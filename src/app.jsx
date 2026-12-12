import React, { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const empty = { name:"", email:"", department:"", year:"1", phone:"" };

export default function App() {
  const [students,setStudents] = useState([]);
  const [form,setForm] = useState(empty);
  const [editing,setEditing] = useState(null);
  const [search,setSearch] = useState("");
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);

  async function loadStudents(term=search) {
    setLoading(true);
    try {
      const res = await fetch(`${API}/students?search=${encodeURIComponent(term)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Could not load students");
      setStudents(data);
    } catch(e) { setMessage(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadStudents(""); }, []);
  useEffect(() => { const timer=setTimeout(()=>loadStudents(search),250); return ()=>clearTimeout(timer); }, [search]);

  function change(e) { setForm({...form,[e.target.name]:e.target.value}); }
  async function submit(e) {
    e.preventDefault(); setMessage("");
    try {
      const res=await fetch(`${API}/students${editing ? `/${editing}` : ""}`,{
        method: editing ? "PUT":"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(form)
      });
      const data=await res.json();
      if(!res.ok) throw new Error(data.message || "Save failed");
      setMessage(editing ? "Student updated successfully." : "Student added successfully.");
      setForm(empty); setEditing(null); loadStudents();
    } catch(err) { setMessage(err.message); }
  }
  function edit(student) {
    setEditing(student.id);
    setForm({name:student.name,email:student.email,department:student.department,year:String(student.year),phone:student.phone || ""});
    window.scrollTo({top:0,behavior:"smooth"});
  }
  async function remove(id) {
    if(!window.confirm("Are you sure you want to delete this student?")) return;
    try {
      const res=await fetch(`${API}/students/${id}`,{method:"DELETE"});
      const data=await res.json();
      if(!res.ok) throw new Error(data.message || "Delete failed");
      setMessage(data.message); loadStudents();
    } catch(e) { setMessage(e.message); }
  }
  function cancel() { setEditing(null); setForm(empty); }

  return <main className="page">
    <header className="top"><div className="brand">SMS<span>.</span></div><div className="topnote">STUDENT PORTAL</div></header>
    <section className="hero"><div><p className="eyebrow">ADMIN DASHBOARD</p><h1>Student Management</h1><p className="sub">Manage student records in one simple place.</p></div><div className="count"><strong>{students.length}</strong><span>Students found</span></div></section>
    {message && <div className="notice" role="status">{message}<button onClick={()=>setMessage("")}>×</button></div>}
    <section className="panel">
      <div className="section-title"><div><p className="eyebrow">{editing ? "UPDATE RECORD" : "NEW RECORD"}</p><h2>{editing ? "Edit student" : "Add a student"}</h2></div></div>
      <form onSubmit={submit} className="form">
        <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Enter student name" required maxLength="100"/></label>
        <label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="student@example.com" required/></label>
        <label>Department<input name="department" value={form.department} onChange={change} placeholder="e.g. Computer Science" required/></label>
        <label>Year<select name="year" value={form.year} onChange={change}><option value="1">1st Year</option><option value="2">2nd Year</option><option value="3">3rd Year</option><option value="4">4th Year</option></select></label>
        <label>Phone number<input name="phone" value={form.phone} onChange={change} placeholder="Optional"/></label>
        <div className="actions"><button className="primary" type="submit">{editing ? "Save changes" : "Add student"}</button>{editing && <button type="button" className="secondary" onClick={cancel}>Cancel</button>}</div>
      </form>
    </section>
    <section className="panel records">
      <div className="recordhead"><div><p className="eyebrow">DIRECTORY</p><h2>Student records</h2></div><input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, email or department…"/></div>
      <div className="tablewrap"><table><thead><tr><th>STUDENT</th><th>DEPARTMENT</th><th>YEAR</th><th>PHONE</th><th>ACTIONS</th></tr></thead>
      <tbody>{loading ? <tr><td colSpan="5" className="empty">Loading records…</td></tr> : students.length ? students.map(s=><tr key={s.id}><td><strong>{s.name}</strong><small>{s.email}</small></td><td>{s.department}</td><td><span className="badge">{s.year}{s.year===1?"st":s.year===2?"nd":s.year===3?"rd":"th"} Year</span></td><td>{s.phone || "—"}</td><td><button className="textbtn" onClick={()=>edit(s)}>Edit</button><button className="textbtn danger" onClick={()=>remove(s.id)}>Delete</button></td></tr>) : <tr><td colSpan="5" className="empty">No students found. Add a record above.</td></tr>}</tbody></table></div>
    </section>
    <footer>Student Management System · React + Express + MySQL</footer>
  </main>;
}
