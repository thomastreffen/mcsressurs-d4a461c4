// @vitest-environment node
import { describe,it,expect,vi,beforeEach } from "vitest";
const mockSend=vi.hoisted(()=>vi.fn(async (_mail:any,_opts:any)=>({ok:true,status:202})));
vi.mock("../../supabase/functions/_shared/m365-sender.ts",()=>({sendMail:mockSend}));
import { deliverOrderSelection } from "../../supabase/functions/_shared/order-multi-recipient-delivery";

class Memory {
  tables:Record<string,any[]>={order_form_participants:[],order_form_submission_attachments:[],order_message_technician_notifications:[],notifications:[],order_form_messages:[],order_form_activity_log:[]};
  from(table:string){return new Query(this,table);}
}
class Query {
  filters:((r:any)=>boolean)[]=[]; operation="read"; payload:any;
  constructor(public db:Memory,public table:string){}
  select(_cols?:string){return this;}
  eq(k:string,v:any){this.filters.push(r=>r[k]===v);return this;}
  is(k:string,v:any){this.filters.push(r=>(r[k]??null)===v);return this;}
  in(k:string,v:any[]){this.filters.push(r=>v.includes(r[k]));return this;}
  insert(v:any){this.operation="insert";this.payload=v;return this;}
  update(v:any){this.operation="update";this.payload=v;return this;}
  async execute(){
    const rows=this.db.tables[this.table];
    if(this.operation==="insert") {
      const p=this.payload;
      if(this.table==="order_message_technician_notifications"&&rows.some(r=>r.message_id===p.message_id&&(r.recipient_key===p.recipient_key||(p.participant_id&&r.participant_id===p.participant_id))))return {data:null,error:{code:"23505"}};
      const row={id:`row-${rows.length}`,attempts:1,...p};rows.push(row);return {data:[row],error:null};
    }
    const matches=rows.filter(r=>this.filters.every(f=>f(r)));
    if(this.operation==="update")matches.forEach(r=>Object.assign(r,this.payload));
    return {data:matches,error:null};
  }
  async maybeSingle(){const r=await this.execute();return {...r,data:r.data?.[0]??null};}
  then(resolve:any,reject:any){return this.execute().then(resolve,reject);}
}
function fixture(){
 const db=new Memory();
 db.tables.order_form_participants=[
  {id:"c",name:"Eirik Oseth",participant_type:"customer",auto_roles:["bestiller"],email:"eirik@example.no",user_id:"eirik",technician_id:null,is_active:true,submission_id:"s",receives_notifications:true},
  {id:"t1",name:"Stian Fosse",participant_type:"technician",auto_roles:["montor"],email:"stian@example.no",user_id:"stian",technician_id:"stian-tech",is_active:true,submission_id:"s",receives_notifications:true},
  {id:"t2",name:"Marcus Bogen Østenengen",participant_type:"technician",auto_roles:["montor"],email:"marcus@example.no",user_id:"marcus",technician_id:"marcus-tech",is_active:true,submission_id:"s",receives_notifications:true},
  {id:"i",name:"Intern deltaker",participant_type:"internal_user",auto_roles:[],email:"internal@example.no",user_id:"internal",technician_id:null,is_active:true,submission_id:"s",receives_notifications:true},
 ];
 const msg={id:"message",submission_id:"s",sender_name:"Thomas Treffen",sender_company_name:"MCS Service AS",sender_user_id:"thomas",body:"Skygard: ta med kabel",recipient_participant_ids:["c","t1","t2","i"],is_visible_to_customer:true,notify_technicians:true};
 db.tables.order_form_messages=[msg];
 return {db,args:{admin:db,msg,sub:{id:"s",company_id:"company",submission_no:"BST-000077",public_tracking_token:"test-token"},uid:"thomas",events:[{id:"event",title:"Skygard",job_number:"JOB-TEST"}],techs:[{id:"stian-tech",email:"stian@example.no",event_id:"event"},{id:"marcus-tech",email:"marcus@example.no",event_id:"event"}],token:null,useSystem:true}};
}
beforeEach(()=>mockSend.mockReset().mockResolvedValue({ok:true,status:202}));
describe("canonical multi-recipient dispatcher with mocked Microsoft",()=>{
 it("one message reaches customer + two technicians + selected internal, with one receipt each",async()=>{const {db,args}=fixture();const result=await deliverOrderSelection(args);expect(result.ok).toBe(true);expect(mockSend).toHaveBeenCalledTimes(4);expect(db.tables.order_form_messages).toHaveLength(1);expect(db.tables.order_message_technician_notifications.map(r=>r.status)).toEqual(["accepted","accepted","accepted","accepted"]);expect(db.tables.notifications.map(r=>r.user_id)).toEqual(["stian","marcus","internal"]);expect(mockSend.mock.calls[0][0].html).toContain("/bestilling/status/test-token");expect(mockSend.mock.calls[1][0].html).toContain("/job-info/event");});
 it("concurrent re-invocation does not send or notify twice",async()=>{const {db,args}=fixture();await Promise.all([deliverOrderSelection(args),deliverOrderSelection(args)]);expect(mockSend).toHaveBeenCalledTimes(4);expect(db.tables.order_message_technician_notifications).toHaveLength(4);expect(db.tables.notifications).toHaveLength(3);});
 it("removed technician is skipped and new technician is not added to the frozen audience",async()=>{const {db,args}=fixture();args.techs=args.techs.filter(t=>t.id!=="marcus-tech");args.techs.push({id:"new-tech",email:"new@example.no",event_id:"event"});await deliverOrderSelection(args);expect(mockSend.mock.calls.map(c=>c[0].to)).toEqual(["eirik@example.no","stian@example.no","internal@example.no"]);expect(db.tables.order_message_technician_notifications.find(r=>r.participant_id==="t2").status).toBe("skipped_inactive");});
 it("unknown outcome stays held even on explicit retry",async()=>{const {args}=fixture();mockSend.mockResolvedValue({ok:false,status:503} as any);await deliverOrderSelection(args);await deliverOrderSelection({...args,retryId:"t1"});expect(mockSend).toHaveBeenCalledTimes(4);});
 it("changing mailbox cannot replay an accepted copy",async()=>{const {args}=fixture();await deliverOrderSelection(args);args.techs[0].email="changed@example.no";await deliverOrderSelection(args);expect(mockSend).toHaveBeenCalledTimes(4);});
 it("definite failed recipient may be retried without replaying other recipients",async()=>{const {args}=fixture();mockSend.mockResolvedValueOnce({ok:false,status:403} as any);await deliverOrderSelection(args);await deliverOrderSelection({...args,retryId:"c"});expect(mockSend).toHaveBeenCalledTimes(5);});
 it("internal-only selection never sends to customer",async()=>{const {args}=fixture();args.msg.recipient_participant_ids=["i"];args.msg.is_visible_to_customer=false;args.msg.notify_technicians=false;await deliverOrderSelection(args);expect(mockSend).toHaveBeenCalledTimes(1);expect(mockSend.mock.calls[0][0].to).toBe("internal@example.no");});
 it("missing assignments are recorded without sending",async()=>{const {db,args}=fixture();args.msg.recipient_participant_ids=[];args.msg.is_visible_to_customer=false;args.techs=[];const r=await deliverOrderSelection(args);expect(mockSend).not.toHaveBeenCalled();expect(r.results).toEqual([{name:"Tildelte montører",status:"no_assignee"}]);expect(db.tables.order_message_technician_notifications[0].status).toBe("no_assignee");});
});