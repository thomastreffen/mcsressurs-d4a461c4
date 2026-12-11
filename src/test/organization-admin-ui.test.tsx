import { render,screen,fireEvent,within } from '@testing-library/react';
import { QueryClient,QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach,it,expect,vi } from 'vitest';
import { OrganizationResourceReview } from '@/components/access-control/OrganizationResourceReview';
import { OrganizationScopeField } from '@/components/access-control/OrganizationScopeField';
import { EffectiveModuleAccessCard } from '@/components/person/EffectiveModuleAccessCard';
const rpc=vi.fn(),select=vi.fn();
vi.mock('@/integrations/supabase/client',()=>({supabase:{rpc:(...args:any[])=>rpc(...args),from:(table:string)=>({select:()=>select(table)})}}));
const wrap=(child:React.ReactNode)=>render(<MemoryRouter><QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false}}})}>{child}</QueryClientProvider></MemoryRouter>);
beforeEach(()=>{vi.clearAllMocks();select.mockImplementation((table:string)=>Promise.resolve({data:table==='departments'?[{id:'D',company_id:'A',name:'Nord',is_active:true}]:[{id:'A',name:'Syntetisk selskap'}],error:null}));rpc.mockImplementation((name:string,args:any)=>Promise.resolve({data:{total:args._kind==='events'?1:0,rows:args._kind==='events'?[{id:'11111111-0000',kind:'events',company_id:'A',department_id:null,resource_scope:null,parents:[],historical:false}]:[]},error:null}));});
it('read-only inventory never offers save or writes while choosing a manual department',async()=>{
 wrap(<OrganizationResourceReview/>);await screen.findByText('Syntetisk selskap · 11111111');
 fireEvent.click(screen.getByRole('button',{name:'Forhåndsvis manuelt valg'}));
 fireEvent.change(screen.getByLabelText('Organisatorisk plassering'),{target:{value:'department'}});
 fireEvent.change(screen.getByLabelText('Avdeling'),{target:{value:'D'}});
 expect(screen.getByRole('status').textContent).toContain('Etter (ikke lagret): Tilhører avdeling – Nord');
 expect(screen.queryByRole('button',{name:/lagre|flytt/i})).toBeNull();
 expect(rpc.mock.calls.every(([name])=>name==='admin_organization_inventory')).toBe(true);
});
it('failed inventory cannot become a reassuring empty state and supports retry',async()=>{
 rpc.mockResolvedValue({data:null,error:{message:'denied'}});wrap(<OrganizationResourceReview/>);
 await screen.findByRole('alert');expect(screen.queryByText('Ingen ressurser i valgt utvalg.')).toBeNull();
 rpc.mockImplementation((_name:string,args:any)=>Promise.resolve({data:{total:0,rows:[]},error:null}));
 fireEvent.click(screen.getByRole('button',{name:'Prøv igjen'}));await screen.findByText('Ingen ressurser i valgt utvalg.');
});
it('department options are bounded by chosen company and exclude inactive departments',()=>{
 wrap(<OrganizationScopeField value={{company_id:'A',department_id:null,resource_scope:'department'}} departments={[{id:'D',company_id:'A',name:'Nord'},{id:'B',company_id:'B',name:'Annet selskap'},{id:'X',company_id:'A',name:'Inaktiv',is_active:false}]} onChange={()=>{}}/>);
 expect(within(screen.getByLabelText('Avdeling')).getAllByRole('option').map(o=>o.textContent)).toEqual(['Velg avdeling','Nord']);
});
it('effective module badge reflects server decision, not a conflicting calculated source; duplicate memberships do not duplicate modules',async()=>{
 const row={company_id:'A',module_key:'orders',allowed:true,server_allowed:false,source:'legacy_admin'};
 rpc.mockResolvedValue({data:[row,row],error:null});wrap(<EffectiveModuleAccessCard userAccountId="synthetic" companies={[{id:'A',name:'Syntetisk selskap'}]}/>);
 await screen.findByText('Server: ingen tilgang');expect(screen.getAllByText('Bestillinger')).toHaveLength(1);expect(screen.getByText('Avvik i beregning')).toBeTruthy();
});
