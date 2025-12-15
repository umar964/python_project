module.exports = [
"[project]/.next-internal/server/app/vault/page/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[project]/src/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/app/vault/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// 'use client';
// import { useEffect, useState } from "react";
// import axios from "axios";
// import VaultItemCard from "../../components/VaultItemCard";
// import PasswordGenerator from "../../components/passwordGenerator";
// import { encrypt } from "../../utils/crypto";
// import Link from "next/link";
// export default function VaultPage() {
//   const [items, setItems] = useState<any[]>([]);
//   const [newItem, setNewItem] = useState({ title:"", username:"", password:"", url:"", notes:"" });
//   const [token, setToken] = useState<string | null>(null);
//   const cryptoKey = "supersecretkey";
//   useEffect(() => {
//     const storedToken = localStorage.getItem("token");
//     setToken(storedToken);
//   }, []);
//   const fetchItems = () => {
//     if (!token) return;
//     axios.get("http://localhost:5000/api/vault", { headers:{ Authorization:`Bearer ${token}` }})
//       .then(res => setItems(res.data))
//       .catch(err => console.log(err));
//   };
//   useEffect(() => { 
//     if(token) fetchItems(); 
//   }, [token]);
//   const handleAdd = () => {
//     if (!token) return;
//     const encryptedPassword = encrypt(newItem.password, cryptoKey);
//     axios.post("http://localhost:5000/api/vault", 
//       { ...newItem, password: encryptedPassword }, 
//       { headers:{ Authorization:`Bearer ${token}` }})
//     .then(() => { 
//       setNewItem({title:"",username:"",password:"",url:"",notes:""}); 
//       fetchItems(); 
//     })
//     .catch(err => console.log(err));
//   };
//   const handleDelete = (id: string) => {
//     if (!token) return;
//     axios.delete(`http://localhost:5000/api/vault/${id}`, { headers:{ Authorization:`Bearer ${token}` }})
//       .then(() => fetchItems())
//       .catch(err => console.log(err));
//   };
//   const handleUpdate = (id: string, updatedItem: any) => {
//     if (!token) return;
//     axios.put(`http://localhost:5000/api/vault/${id}`, updatedItem, { headers:{ Authorization:`Bearer ${token}` }})
//       .then(() => fetchItems())
//       .catch(err => console.log(err));
//   };
//   return (
//     <div className="min-h-screen bg-gray-900 text-white p-8">
//         <Link href="/vault" className="px-4 py-2 bg-purple-600 rounded hover:bg-purple-700">Vault</Link>
//       <h1 className="text-3xl font-bold mb-6">Your Vault</h1>
//       <div className="mb-6 p-4 bg-gray-800 rounded space-y-2">
//         <input placeholder="Title" value={newItem.title} onChange={e=>setNewItem({...newItem,title:e.target.value})} className="p-2 rounded text-black w-full"/>
//         <input placeholder="Username" value={newItem.username} onChange={e=>setNewItem({...newItem,username:e.target.value})} className="p-2 rounded text-black w-full"/>
//         <PasswordGenerator setPassword={(p)=>setNewItem({...newItem,password:p})}/>
//         <input placeholder="URL" value={newItem.url} onChange={e=>setNewItem({...newItem,url:e.target.value})} className="p-2 rounded text-black w-full"/>
//         <input placeholder="Notes" value={newItem.notes} onChange={e=>setNewItem({...newItem,notes:e.target.value})} className="p-2 rounded text-black w-full"/>
//         <button onClick={handleAdd} className="px-4 py-2 bg-green-600 rounded hover:bg-green-700">Add Item</button>
//       </div>
//       <div className="space-y-4">
//         {items.map(item => (
//           <VaultItemCard 
//             key={item._id} 
//             item={item} 
//             cryptoKey={cryptoKey} 
//             onDelete={handleDelete} 
//             onUpdate={handleUpdate} // 👈 added
//           />
//         ))}
//       </div>
//     </div>
//   );
// }
}),
"[project]/src/app/vault/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/vault/page.tsx [app-rsc] (ecmascript)"));
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d9650c7a._.js.map