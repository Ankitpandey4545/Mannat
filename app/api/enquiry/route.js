export async function POST(request){
  let data;try{data=await request.json()}catch{return Response.json({message:'Please submit a valid enquiry.'},{status:400})}
  if(!data||typeof data!=='object'||Array.isArray(data))return Response.json({message:'Please submit a valid enquiry.'},{status:400})
  const limits={fullName:120,organization:160,phone:30,email:254,category:80,quantity:12,customization:1500,deliveryDate:30,message:2000}
  for(const [field,limit] of Object.entries(limits)){if(data[field]!==undefined&&(typeof data[field]!=='string'||data[field].length>limit))return Response.json({message:'Please check the enquiry fields and try again.'},{status:400})}
  for(const field of ['fullName','organization','phone','email','category']){if(!String(data?.[field]||'').trim())return Response.json({message:'Please complete all required fields.'},{status:400})}
  const email=String(data.email);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return Response.json({message:'Please enter a valid email address.'},{status:400})
  const webhook=process.env.MANNATTEES_ENQUIRY_WEBHOOK;if(!webhook)return Response.json({message:'Enquiry delivery is not configured yet. Please use WhatsApp or contact the team directly.'},{status:503})
  try{const response=await fetch(webhook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error();return Response.json({message:'Enquiry sent.'})}catch{return Response.json({message:'We could not deliver your enquiry right now. Please try WhatsApp.'},{status:502})}
}
