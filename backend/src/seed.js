const pods = ['Alpha','Bravo','Charlie','Delta','Echo'];
const processes = ['Customer Support','Abandoned Cart Conversions','Retention','NDR'];
const employees = Array.from({length:35},(_,i)=>({
 id:`E${String(i+1).padStart(3,'0')}`, name:['Aarav Shah','Diya Patel','Kabir Mehta','Anaya Desai','Ishaan Joshi','Sara Khan','Rohan Gupta'][i%7]+` ${i+1}`,
 pod:pods[Math.floor(i/7)], podLead:i%7===0, availability:'available', weeklyOff:i%7,
 assignments:[]
}));
const brands = Array.from({length:20},(_,i)=>({id:`B${String(i+1).padStart(2,'0')}`,name:['UrbanNest','GlowCart','DailyDose','PureLiving','TrendHive'][i%5]+` ${i+1}`,pod:pods[i%5],processes:[]}));
// 16 single-resource brands (80%) and four multi-resource brands.
brands.forEach((b,i)=>{
 const assigned = i<16 ? [i] : [16+(i-16)*3,17+(i-16)*3,18+(i-16)*3];
 const procList = processes.slice(0, i%3+1);
 b.processes=procList.map((name,j)=>({name,operatingRule:j===0?'365_days':j===1?'weekdays_holidays_off':'sundays_holidays_off',minimumStaff:j===0&&i>=16?2:1,employeeIds:[]}));
 assigned.forEach((empIndex,j)=>{
   const pIndex=i<16?null:j%procList.length;
   if(pIndex===null) b.processes.forEach(p=>p.employeeIds.push(employees[empIndex].id));
   else b.processes[pIndex].employeeIds.push(employees[empIndex].id);
   employees[empIndex].assignments.push({brandId:b.id,processes:pIndex===null?procList:[procList[pIndex]]});
 });
});
module.exports={employees,brands,processes,pods};
