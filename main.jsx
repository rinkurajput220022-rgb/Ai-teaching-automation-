import React, {useMemo, useState} from "react";
import {createRoot} from "react-dom/client";
import {Upload, Mic, FileText, WandSparkles, Play, Download, Settings2, Video, AudioLines, CheckCircle2, PencilLine, MonitorPlay} from "lucide-react";
import "./style.css";

function App(){
  const [topic,setTopic]=useState("");
  const [notes,setNotes]=useState(null);
  const [voice,setVoice]=useState(null);
  const [language,setLanguage]=useState("Hindi + English");
  const [style,setStyle]=useState("Apple Pencil realistic");
  const [format,setFormat]=useState("iPad landscape (16:9)");
  const [pen,setPen]=useState("Hide pen, show writing");
  const [speed,setSpeed]=useState("Natural teaching speed");
  const [status,setStatus]=useState("idle");
  const [script,setScript]=useState("");
  const [duration,setDuration]=useState("5–8 minutes");
  const noteName=notes?.name || "No notes uploaded";
  const voiceName=voice?.name || "No voice sample uploaded";
  const canStart=topic.trim() || notes;
  const fileLabel=(f)=>f ? `${f.name} · ${(f.size/1024/1024).toFixed(1)} MB` : "";
  function makeDraft(){
    const subject=topic.trim() || (notes?.name?.replace(/\.[^.]+$/,"") || "Your lesson");
    setScript(`LESSON: ${subject}\n\nINTRODUCTION\nWelcome! In this lesson, we will understand ${subject} step by step. Keep your notes ready and let's begin.\n\nKEY IDEA 1\nFirst, let's understand the basic concept. Write the definition clearly, then pause so learners can read it. Explain the meaning in simple language and give one everyday example.\n\nKEY IDEA 2\nNow connect this idea to the next important point. Write the key terms one by one, underline the most important phrase, and explain why it matters.\n\nWORKED EXAMPLE\nLet's solve a simple example together. Show each step on the notebook, explain the reasoning, and briefly recap the result.\n\nRECAP\nToday we learned the main idea, its important points, and how to apply it. Revise these notes once and try a practice question. See you in the next lesson!`);
    setStatus("draft");
  }
  function exportDraft(){
    const blob=new Blob([script || "Create a lesson draft first."],{type:"text/plain"});
    const url=URL.createObjectURL(blob); const a=document.createElement("a");
    a.href=url; a.download="lesson-script.txt"; a.click(); URL.revokeObjectURL(url);
  }
  return <div className="app">
    <aside className="sidebar">
      <div className="brand"><div className="brandmark"><PencilLine size={20}/></div><div><b>LessonFlow</b><small>AI STUDIO</small></div></div>
      <div className="nav active"><WandSparkles size={18}/> Create lesson</div>
      <div className="nav"><FileText size={18}/> My projects</div>
      <div className="nav"><AudioLines size={18}/> Voice library</div>
      <div className="nav"><Settings2 size={18}/> Settings</div>
      <div className="sidebar-bottom"><div className="avatar">LF</div><div><b>Your workspace</b><small>Personal studio</small></div></div>
    </aside>
    <main>
      <header><div><div className="eyebrow">AI VIDEO WORKSPACE</div><h1>Create a teaching video</h1><p>Turn notes into a faceless, iPad-style lesson using your voice.</p></div><div className="top-pill"><span className="dot"></span> Screen-recording mode</div></header>
      <div className="layout">
        <section className="left">
          <div className="card">
            <div className="section-title"><span className="step">01</span><div><h2>Lesson content</h2><p>Start with a topic or upload your notes.</p></div></div>
            <label>LESSON TOPIC</label><input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="e.g. Photosynthesis, Newton's Laws..."/>
            <label className="upload-label">UPLOAD NOTES (PDF, DOCX, PPTX, IMAGE)</label>
            <label className="dropzone"><input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.png,.jpg,.jpeg" onChange={e=>setNotes(e.target.files?.[0]||null)}/><Upload size={22}/><b>{notes ? notes.name : "Choose a notes file"}</b><small>{notes ? fileLabel(notes) : "or drag and drop it here"}</small></label>
            <div className="hint">The starter currently stores the selected file in this browser session. Document extraction will be connected in the backend.</div>
          </div>
          <div className="card">
            <div className="section-title"><span className="step">02</span><div><h2>Your voice</h2><p>Add a sample of your own voice for narration.</p></div></div>
            <label className="dropzone voice"><input type="file" accept="audio/*" onChange={e=>setVoice(e.target.files?.[0]||null)}/><Mic size={22}/><b>{voice ? voice.name : "Upload your voice sample"}</b><small>{voice ? fileLabel(voice) : "WAV, MP3 or M4A · Use a voice you own or have permission to clone"}</small></label>
            <div className="field-row"><div><label>NARRATION LANGUAGE</label><select value={language} onChange={e=>setLanguage(e.target.value)}><option>Hindi + English</option><option>English</option><option>Hindi</option><option>Multiple Indian languages</option></select></div><div><label>VIDEO LENGTH</label><select value={duration} onChange={e=>setDuration(e.target.value)}><option>3–5 minutes</option><option>5–8 minutes</option><option>8–12 minutes</option><option>12–20 minutes</option></select></div></div>
          </div>
          <div className="card">
            <div className="section-title"><span className="step">03</span><div><h2>Screen-recording style</h2><p>Your selected defaults are already applied.</p></div></div>
            <div className="settings-grid">
              <div><label>WRITING STYLE</label><select value={style} onChange={e=>setStyle(e.target.value)}><option>Apple Pencil realistic</option><option>Digital stylus</option><option>Handwritten marker</option></select></div>
              <div><label>SCREEN FORMAT</label><select value={format} onChange={e=>setFormat(e.target.value)}><option>iPad landscape (16:9)</option><option>iPad portrait (9:16)</option></select></div>
              <div><label>PEN VISIBILITY</label><select value={pen} onChange={e=>setPen(e.target.value)}><option>Hide pen, show writing</option><option>Show moving pen</option></select></div>
              <div><label>WRITING SPEED</label><select value={speed} onChange={e=>setSpeed(e.target.value)}><option>Natural teaching speed</option><option>Fast writing</option></select></div>
            </div>
            <div className="preview"><div className="preview-top"><span><i></i> Notebook · Untitled lesson</span><span>100%</span></div><div className="paper"><small>LESSON NOTES</small><h3>{topic || "Your lesson title"}</h3><div className="ink-line long"></div><div className="ink-line mid"></div><div className="ink-line short"></div><div className="scribble"><span>Key idea</span><em>Important concept</em></div><div className="ink-line long"></div><div className="ink-line mid"></div><div className="highlight">Remember this point</div></div><div className="preview-foot"><span>◉ Screen recording preview</span><span>16:9</span></div></div>
          </div>
          <button className="primary" disabled={!canStart} onClick={makeDraft}><WandSparkles size={18}/> Generate lesson script <span>→</span></button>
          <p className="disclaimer">This starter builds the lesson workflow and script preview. Actual AI voice cloning, document reading, synchronized handwriting rendering, and MP4 export require the server integrations described in README.</p>
        </section>
        <section className="right">
          <div className="card summary">
            <div className="section-title"><div className="iconbox"><MonitorPlay size={19}/></div><div><h2>Video setup</h2><p>Your current production settings</p></div></div>
            <div className="summary-row"><span>Visual style</span><b>{style}</b></div><div className="summary-row"><span>Canvas</span><b>16:9 landscape</b></div><div className="summary-row"><span>Pen cursor</span><b>Hidden</b></div><div className="summary-row"><span>Writing pace</span><b>Natural</b></div><div className="summary-row"><span>Voice</span><b>{voice ? "Sample selected" : "Not added yet"}</b></div>
          </div>
          <div className="card output">
            <div className="output-head"><div><div className="eyebrow">OUTPUT</div><h2>Lesson preview</h2></div><Video size={20}/></div>
            {status==="idle" ? <div className="empty"><div className="empty-icon"><Play size={24}/></div><b>Your lesson will appear here</b><p>Add a topic or notes, then generate a lesson script to preview the content.</p></div> :
            <><div className="ready"><CheckCircle2 size={17}/> Draft created</div><pre>{script}</pre><button className="secondary" onClick={exportDraft}><Download size={16}/> Download script</button></>}
          </div>
          <div className="note"><b>Privacy & voice consent</b><p>Only upload your own voice or a voice sample you have explicit permission to use. Keep samples private and remove them when no longer needed.</p></div>
        </section>
      </div>
    </main>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);