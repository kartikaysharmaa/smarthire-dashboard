import React from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

const data = {
 interviews:268,
 shortlisted:142,
 avgScore:6.9,
 avgTime:5.8,
 timeSaved:134,
 costSaved:3780,
 scoreDist:[52,90,70,56],
 roles:[
  {role:"Backend",shortlisted:70,avgScore:7.5},
  {role:"Product",shortlisted:45,avgScore:6.8},
  {role:"QA",shortlisted:27,avgScore:6.2}
 ],
 timeBuckets:[40,120,70,38]
};

function generateInsights(data){
 const insights=[];
 const rate=(data.shortlisted/data.interviews)*100;
 insights.push(`Shortlisting rate is ${rate.toFixed(1)}%`);
 insights.push(data.avgScore>7?"Strong candidate quality":"Moderate candidate quality");
 insights.push(data.avgTime<6?"Fast interview completion":"Moderate interview completion");
 return insights;
}

function generateActionPlan(data){
 const actions=[];
 const weak=data.roles.reduce((a,b)=>a.avgScore<b.avgScore?a:b);
 const strong=data.roles.reduce((a,b)=>a.avgScore>b.avgScore?a:b);

 actions.push({title:`Improve ${weak.role} sourcing`,reason:"Low scores indicate weak candidate pool"});
 actions.push({title:`Scale ${strong.role} hiring`,reason:"Strong performance and quality"});
 if(data.avgTime>6){
  actions.push({title:"Introduce reminders",reason:"Completion time is high"});
 }
 actions.push({title:"Expand SmartHire usage",reason:"Strong efficiency observed"});
 return actions;
}

export default function Dashboard(){
 const insights=generateInsights(data);
 const actions=generateActionPlan(data);

 return(
 <div style={{padding:20,fontFamily:"Arial"}}>
  <h2>SmartHire Dashboard</h2>

  <div style={{display:"flex",gap:20}}>
   <Card title="Shortlisted" value={data.shortlisted}/>
   <Card title="Interviews" value={data.interviews}/>
   <Card title="Avg Score" value={data.avgScore}/>
   <Card title="Time to Complete" value={data.avgTime+" hrs"}/>
  </div>

  <h3>AI Insights</h3>
  <ul>{insights.map((i,idx)=><li key={idx}>• {i}</li>)}</ul>

  <h3>AI Action Plan</h3>
  <ul>{actions.map((a,idx)=><li key={idx}><b>{a.title}</b> — {a.reason}</li>)}</ul>

  <h3>Score Distribution</h3>
  <Bar data={{labels:["Strong","Hire","Consider","No Hire"],datasets:[{data:data.scoreDist}]}}/>

  <h3>Role-wise Shortlisting</h3>
  <Bar data={{labels:data.roles.map(r=>r.role),datasets:[{data:data.roles.map(r=>r.shortlisted)}]}}/>

  <h3>Time to Complete Interview</h3>
  <Bar data={{labels:["<2","2-6","6-12",">12"],datasets:[{data:data.timeBuckets}]}}/>

 </div>);
}

function Card({title,value}){
 return <div style={{border:"1px solid #ccc",padding:10}}><b>{title}</b><div>{value}</div></div>;
}
