
const supaBase = supabase.createClient(
  "https://ahxmxvdqqyvfvnlfmfmj.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFoeG14dmRxcXl2ZnZubGZtZm1qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwNTYyMTYsImV4cCI6MjA2OTYzMjIxNn0.2f6EBYFSQPjQl2aR2k71BXOz92W69l-kS8JGRhHeV44"
);

console.log(supaBase);

async function getData(){
  const {data,error} = await supaBase
  .from("messages").select("*");
  console.log(data);
  console.log(error);
}

async function saveData(){
  const {data,error} = await supaBase
   .from("messages").insert([{content: "Hello from frontend",id:"1"}]).select(); 
  console.log("saved:",data,"error",error);
};
