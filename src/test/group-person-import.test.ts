import { describe,it,expect } from 'vitest';
import { validateImportChoices, type ImportChoice } from '../../supabase/functions/_shared/group-import-rules';
const companies=[{id:'a',name:'Elektrotavler'},{id:'b',name:'Service'}],departments=[{id:'rud',company_id:'a',name:'Rudshøgda'}],roles=[{id:'tech',name:'Montør'},{id:'head',name:'Prosjektleder'},{id:'super',name:'Superadmin'}];
const row=(patch:Partial<ImportChoice>={}):ImportChoice=>({microsoftId:'ms1',name:'Test',email:'synthetic@example.test',company_id:'a',department_id:'rud',role_id:'tech',relationship_type:'employee',include_in_hms_people:false,is_plannable_resource:false,send_invite:false,...patch});
const check=(rows:ImportChoice[],existing:string[]=[])=>validateImportChoices(rows,companies,departments,roles,existing);
describe('eksplisitt konsernimport',()=>{
 it('krever aktivt selskap; ingen e-postdomene bestemmer arbeidsgiver',()=>expect(check([row({company_id:''})])[0].valid).toBe(false));
 it('krever relevant avdeling og avviser avdeling fra annet selskap',()=>{expect(check([row({department_id:null})])[0].valid).toBe(false);expect(check([row({company_id:'b'})])[0].valid).toBe(false);});
 it('tillater selskap uten registrerte avdelinger',()=>expect(check([row({company_id:'b',department_id:null})])[0].valid).toBe(true));
 it('støtter blandede selskaper og individuelle profiler uten automatisk planlegging eller invitasjon',()=>{const r=check([row(),row({microsoftId:'ms2',email:'two@example.test',company_id:'b',department_id:null,role_id:'head'})]);expect(r.every(v=>v.valid)).toBe(true);expect(r.every(v=>!v.send_invite&&!v.is_plannable_resource&&!v.include_in_hms_people)).toBe(true);});
 it('avviser normaliserte duplikater og eksisterende person',()=>{expect(check([row(),row({email:' SYNTHETIC@example.test '})])[1].valid).toBe(false);expect(check([row()],['Synthetic@Example.test'])[0].valid).toBe(false);});
 it('kan ikke gjøre ekstern tilgang til falsk ansettelse',()=>expect(check([row({relationship_type:'external_access'})])[0].valid).toBe(false));
 it('samme Microsoft-identitet kan ikke opprette flere personer',()=>expect(check([row(),row({email:'other@example.test'})])[1].valid).toBe(false));
 it('krever profil og avviser superadmin-import',()=>{expect(check([row({role_id:''})])[0].valid).toBe(false);expect(check([row({role_id:'super'})])[0].valid).toBe(false);});
});
