const {employees,brands}=require('./seed');
const dayKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function isOperating(rule,date,holidays){const day=date.getDay(),holiday=holidays.includes(dayKey(date));if(rule==='365_days')return true;if(rule==='weekdays_holidays_off')return !holiday;if(rule==='sundays_holidays_off')return day!==0&&!holiday;return true;}
function generateRoster({year,month,holidays=[],leave=[],weeklyOffOverrides={}}){
 const days=new Date(year,month,0).getDate(), roster=[], conflicts=[];
 for(let d=1;d<=days;d++){
  const date=new Date(year,month-1,d),key=dayKey(date), assignments=[], occupied=new Set();
  for(const brand of brands)for(const process of brand.processes){
   if(!isOperating(process.operatingRule,date,holidays))continue;
   const available=process.employeeIds.map(id=>employees.find(e=>e.id===id)).filter(e=>e&&e.availability==='available'&&!leave.some(l=>l.employeeId===e.id&&l.date===key)&&!occupied.has(e.id)&&((weeklyOffOverrides[e.id]??e.weeklyOff)!==date.getDay()));
   const chosen=available.slice(0,Math.max(1,process.minimumStaff));
   chosen.forEach(e=>{occupied.add(e.id);assignments.push({employeeId:e.id,employeeName:e.name,brandId:brand.id,brandName:brand.name,process:process.name,status:'WORK'});});
   if(chosen.length<process.minimumStaff)conflicts.push({date:key,brand:brand.name,process:process.name,required:process.minimumStaff,available:chosen.length,message:`Coverage gap: ${process.minimumStaff} required, ${chosen.length} available`});
  }
  for(const e of employees){if(!assignments.some(a=>a.employeeId===e.id))assignments.push({employeeId:e.id,employeeName:e.name,brandId:'',brandName:'—',process:'—',status:leave.some(l=>l.employeeId===e.id&&l.date===key)?'LEAVE':((weeklyOffOverrides[e.id]??e.weeklyOff)===date.getDay()?'WEEKLY OFF':'OFF')});}
  roster.push({date:key,assignments});
 }
 return {year,month,roster,conflicts,summary:{days,employees:employees.length,coverageGaps:conflicts.length}};
}
function validateRoster(roster){const conflicts=[];for(const day of roster||[]){const seen=new Set();for(const a of day.assignments||[]){if(a.status==='WORK'){if(seen.has(a.employeeId))conflicts.push({date:day.date,employeeId:a.employeeId,message:'Employee assigned to overlapping responsibilities'});seen.add(a.employeeId);}}}return conflicts;}
module.exports={generateRoster,validateRoster};
