module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/utils/crypto.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decrypt",
    ()=>decrypt,
    "encrypt",
    ()=>encrypt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/crypto-js/index.js [app-ssr] (ecmascript)");
;
function encrypt(text, key) {
    const ciphertext = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].AES.encrypt(text, key).toString();
    return ciphertext;
}
function decrypt(ciphertext, key) {
    const bytes = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].AES.decrypt(ciphertext, key);
    return bytes.toString(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$crypto$2d$js$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].enc.Utf8);
}
}),
"[project]/src/app/vault/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
__turbopack_context__.s([
    "default",
    ()=>VaultItemCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$crypto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/crypto.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function VaultItemCard({ item, cryptoKey, onDelete, onUpdate }) {
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editing, setEditing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editItem, setEditItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        title: item.title,
        username: item.username,
        password: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$crypto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["decrypt"])(item.password, cryptoKey),
        url: item.url,
        notes: item.notes
    });
    const handleCopy = (text)=>{
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(()=>setCopied(false), 15000); // auto clear after 15s
    };
    const handleSave = ()=>{
        const encryptedPassword = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$crypto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["encrypt"])(editItem.password, cryptoKey);
        onUpdate(item._id, {
            ...editItem,
            password: encryptedPassword
        });
        setEditing(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 bg-gray-800 rounded space-y-2",
        children: editing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    value: editItem.title,
                    onChange: (e)=>setEditItem({
                            ...editItem,
                            title: e.target.value
                        }),
                    className: "p-1 rounded text-black w-full"
                }, void 0, false, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 120,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    value: editItem.username,
                    onChange: (e)=>setEditItem({
                            ...editItem,
                            username: e.target.value
                        }),
                    className: "p-1 rounded text-black w-full"
                }, void 0, false, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 121,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    value: editItem.password,
                    onChange: (e)=>setEditItem({
                            ...editItem,
                            password: e.target.value
                        }),
                    className: "p-1 rounded text-black w-full"
                }, void 0, false, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 122,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    value: editItem.url,
                    onChange: (e)=>setEditItem({
                            ...editItem,
                            url: e.target.value
                        }),
                    className: "p-1 rounded text-black w-full"
                }, void 0, false, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 123,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    value: editItem.notes,
                    onChange: (e)=>setEditItem({
                            ...editItem,
                            notes: e.target.value
                        }),
                    className: "p-1 rounded text-black w-full"
                }, void 0, false, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 124,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleSave,
                            className: "px-2 py-1 bg-green-600 rounded",
                            children: "Save"
                        }, void 0, false, {
                            fileName: "[project]/src/app/vault/page.tsx",
                            lineNumber: 126,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setEditing(false),
                            className: "px-2 py-1 bg-gray-600 rounded",
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/src/app/vault/page.tsx",
                            lineNumber: 127,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 125,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "font-bold",
                    children: item.title
                }, void 0, false, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 132,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        "Username: ",
                        item.username
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 133,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        "Password: ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$crypto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["decrypt"])(item.password, cryptoKey)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 134,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        "URL: ",
                        item.url
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 135,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        "Notes: ",
                        item.notes
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 136,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>handleCopy((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$crypto$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["decrypt"])(item.password, cryptoKey)),
                            className: "px-2 py-1 bg-blue-600 rounded",
                            children: copied ? "Copied!" : "Copy Password"
                        }, void 0, false, {
                            fileName: "[project]/src/app/vault/page.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>onDelete(item._id),
                            className: "px-2 py-1 bg-red-600 rounded",
                            children: "Delete"
                        }, void 0, false, {
                            fileName: "[project]/src/app/vault/page.tsx",
                            lineNumber: 141,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setEditing(true),
                            className: "px-2 py-1 bg-yellow-500 rounded",
                            children: "Edit"
                        }, void 0, false, {
                            fileName: "[project]/src/app/vault/page.tsx",
                            lineNumber: 142,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/vault/page.tsx",
                    lineNumber: 137,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true)
    }, void 0, false, {
        fileName: "[project]/src/app/vault/page.tsx",
        lineNumber: 117,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c4f42b59._.js.map