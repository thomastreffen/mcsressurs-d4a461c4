import { it,expect } from 'vitest';
import { classifyOrganization,validateOrganizationChoice,suggestOrganization,suggestNewOrganization,previewDepartmentDecision,type OrganizationResource,type DepartmentDecisionInput } from '@/lib/organization-scope';
const depts=[{id:'dA',company_id:'A',name:'Nord'},{id:'dB',company_id:'B',name:'Sør'},{id:'old',company_id:'A',name:'Utgått',is_active:false}];
const resource=(id:string,extra:Partial<OrganizationResource>={}):OrganizationResource=>({id,kind:'events',company_id:'A',department_id:null,resource_scope:null,historical:false,parents:[],...extra});
const base:DepartmentDecisionInput={active:true,existingAllowed:true,superadmin:false,companyMember:true,companyWide:false,matchingDepartment:false,explicitRead:false,explicitWrite:false,action:'view',scope:'department',enforce:true};
it('null legacy department is unresolved, never implicitly company shared',()=>{
 expect(classifyOrganization(resource('x'))).toBe('unresolved');expect(classifyOrganization(resource('x',{department_id:'dA'}))).toBe('department');
 expect(classifyOrganization(resource('x',{resource_scope:'company_shared'}))).toBe('company_shared');
});
it('company and active department must match; shared and unresolved cannot carry a department',()=>{
 expect(validateOrganizationChoice({company_id:'A',department_id:'dA',resource_scope:'department'},depts)).toBeNull();
 for(const department_id of ['dB','old',null])expect(validateOrganizationChoice({company_id:'A',department_id,resource_scope:'department'},depts)).not.toBeNull();
 expect(validateOrganizationChoice({company_id:'A',department_id:'dA',resource_scope:'company_shared'},depts)).not.toBeNull();
});
it('historical proposal comes only from consistent same-company parent IDs',()=>{
 const p=resource('p',{department_id:'dA'}),r=resource('r',{parents:[{kind:'events',id:'p'}]});
 expect(suggestOrganization(r,[p,r],depts)).toMatchObject({after:{company_id:'A',department_id:'dA',resource_scope:'department'},source:'Entydig overordnet objekt'});
 expect(r.department_id).toBeNull();
 for(const parent of [resource('p'),resource('p',{company_id:'B',department_id:'dB'})])expect(suggestOrganization(r,[r,parent],depts).after).toBeNull();
 expect(suggestOrganization(r,[r],depts).after).toBeNull();
});
it('ambiguous or invalid parents never produce a historical bulk change',()=>{
 const r=resource('r',{parents:[{kind:'events',id:'p'},{kind:'events',id:'q'}]});
 expect(suggestOrganization(r,[r,resource('p',{department_id:'dA'}),resource('q',{resource_scope:'company_shared'})],depts).after).toBeNull();
 expect(suggestOrganization(resource('x',{company_id:null}),[],depts).after).toBeNull();
});
it('explicit existing department is retained and not silently overridden',()=>{
 const r=resource('r',{department_id:'dA',parents:[{kind:'events',id:'p'}]});expect(suggestOrganization(r,[r,resource('p',{department_id:'dB'})],depts).after).toBeNull();
});
it('new-resource context suggests same-company parent before selected context, never other-company employee context',()=>{
 const parent={company_id:'A',department_id:'dA',resource_scope:'department' as const};
 expect(suggestNewOrganization(parent,{company_id:'A',department_id:null,resource_scope:'company_shared'},'A',depts)).toEqual(parent);
 expect(suggestNewOrganization({...parent,company_id:'B'},null,'A',depts).resource_scope).toBe('unresolved');
});
it('department rule never expands existing access, including superadmin or explicit participation',()=>{
 expect(previewDepartmentDecision({...base,existingAllowed:false,superadmin:true,explicitRead:true}).allowed).toBe(false);
 expect(previewDepartmentDecision({...base,active:false,companyWide:true}).allowed).toBe(false);
});
it('company-wide leader and matching department leader pass; another department fails',()=>{
 expect(previewDepartmentDecision({...base,companyWide:true,action:'edit'}).allowed).toBe(true);
 expect(previewDepartmentDecision({...base,matchingDepartment:true,action:'edit'}).allowed).toBe(true);
 expect(previewDepartmentDecision(base).allowed).toBe(false);
});
it('cross-company participation is exact and action-bound, not inherited company access',()=>{
 expect(previewDepartmentDecision({...base,companyMember:false,explicitRead:true}).allowed).toBe(true);
 expect(previewDepartmentDecision({...base,companyMember:false,explicitRead:true,action:'edit'}).allowed).toBe(false);
 expect(previewDepartmentDecision({...base,companyMember:false,explicitWrite:true,action:'edit'}).allowed).toBe(true);
 expect(previewDepartmentDecision({...base,companyMember:false,matchingDepartment:true}).allowed).toBe(false);
});
it('shared resources allow existing same-company reading, not arbitrary edits',()=>{
 expect(previewDepartmentDecision({...base,scope:'company_shared'}).allowed).toBe(true);
 expect(previewDepartmentDecision({...base,scope:'company_shared',action:'edit'}).allowed).toBe(false);
});
it('unresolved resources keep existing rule with review rather than falsely asserting isolation',()=>{
 expect(previewDepartmentDecision({...base,scope:'unresolved'})).toMatchObject({allowed:true,review:true});
 expect(previewDepartmentDecision({...base,enforce:false})).toMatchObject({allowed:true,review:true});
});
