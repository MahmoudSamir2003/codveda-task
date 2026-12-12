const base=process.env.BASE_URL||'http://127.0.0.1:3000';const out=async(path,options={})=>{const r=await fetch(base+path,options);const data=await r.json().catch(()=>null);return {status:r.status,data}};
const health=await out('/api/health');if(health.status!==200||!health.data.ok)throw Error('health failed');
const login=await out('/api/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:'admin@codveda.dev',password:'Admin123!'})});if(login.status!==200)throw Error('login failed');
const token=login.data.token;const products=await out('/api/products',{headers:{Authorization:`Bearer ${token}`}});if(products.status!==200||!products.data.items.length)throw Error('products failed');
const gql=await out('/graphql',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({query:'{ products { id name } }'})});if(gql.status!==200||gql.data.errors)throw Error('graphql failed');
console.log('smoke: health, login, products and graphql passed');
