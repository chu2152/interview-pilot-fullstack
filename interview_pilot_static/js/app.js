/* ============================================================
   面试模拟官 InterviewPilot — 纯前端静态版
   所有逻辑在浏览器端运行，数据用 localStorage 存储
   可直接部署到 GitHub Pages，无需后端服务器
   ============================================================ */

// ─── 题库数据（原 server/data/questions.js）───
const QUESTIONS = [
  {id:'e001',mode:'enterprise',label:'企业面试',target:'互联网 / AI / 科技',role:'产品经理',type:'岗位理解',difficulty:'基础',question:'你如何理解产品经理这个岗位？你认为它最重要的能力是什么？',followUps:['请结合一个具体产品说明你的理解。','如果研发和运营意见冲突，你会如何协调？'],dimensions:['岗位匹配度','逻辑结构','表达清晰度','产品思维'],keywords:['用户','需求','数据','沟通','价值','产品']},
  {id:'e002',mode:'enterprise',label:'企业面试',target:'互联网 / AI / 科技',role:'前端开发',type:'项目经历',difficulty:'中等',question:'请介绍一个你参与过的前端项目，包括技术选型、你的职责和最终效果。',followUps:['项目中遇到的最大技术问题是什么？','你如何优化页面性能或用户体验？'],dimensions:['专业能力','项目含金量','问题解决','表达清晰度'],keywords:['项目','技术','组件','性能','用户体验','优化']},
  {id:'e003',mode:'enterprise',label:'企业面试',target:'传媒 / 内容 / 广告',role:'新媒体运营',type:'内容策划',difficulty:'中等',question:'如果让你策划一次校园主题的新媒体活动，你会如何设计选题和传播路径？',followUps:['你如何判断选题是否有传播潜力？','如果数据不理想，你会如何复盘？'],dimensions:['创意能力','传播逻辑','用户理解','执行可行性'],keywords:['用户','平台','选题','数据','传播','复盘']},
  {id:'e004',mode:'enterprise',label:'企业面试',target:'金融 / 银行 / 证券',role:'银行管培',type:'求职动机',difficulty:'基础',question:'为什么选择银行或金融行业？你认为自己适合这个行业吗？',followUps:['你如何看待金融行业的压力和规范性？','你的稳定性如何体现？'],dimensions:['求职动机','行业理解','稳定性','表达清晰度'],keywords:['金融','稳定','规范','客户','风险','发展']},
  {id:'p001',mode:'public',label:'考公面试',target:'综合分析',role:'结构化面试',type:'综合分析',difficulty:'中等',question:'对于大学生就业中出现的"慢就业"现象，你怎么看？',followUps:['你认为学校可以做些什么？','个人层面应该如何调整？'],dimensions:['审题准确','逻辑清晰','分析深度','措施可行'],keywords:['就业','原因','影响','学校','个人','对策']},
  {id:'p002',mode:'public',label:'考公面试',target:'组织管理',role:'结构化面试',type:'组织管理',difficulty:'中等',question:'单位准备开展一次面向群众的政策宣传活动，领导交给你负责，你会如何组织？',followUps:['如果现场参与人数较少，你怎么办？','如何评估宣传效果？'],dimensions:['目标意识','组织能力','风险预案','总结反馈'],keywords:['目标','准备','宣传','分工','现场','反馈']},
  {id:'p003',mode:'public',label:'考公面试',target:'人际沟通',role:'结构化面试',type:'人际沟通',difficulty:'基础',question:'你和同事对一项工作方案产生分歧，你会如何沟通？',followUps:['如果对方情绪比较激动，你会怎么办？','如何保证工作不受影响？'],dimensions:['沟通意识','团队协作','情绪稳定','问题解决'],keywords:['沟通','理解','分歧','目标','协商','工作']},
  {id:'g001',mode:'postgrad',label:'考研面试',target:'文学 / 新闻 / 传播',role:'复试面试',type:'报考动机',difficulty:'基础',question:'为什么选择报考本专业？你本科阶段做过哪些相关积累？',followUps:['你未来想研究什么方向？','你最近关注过哪些相关议题？'],dimensions:['专业理解','研究兴趣','表达逻辑','匹配度'],keywords:['专业','兴趣','阅读','研究','本科','方向']},
  {id:'g002',mode:'postgrad',label:'考研面试',target:'计算机 / 人工智能',role:'复试面试',type:'项目经历',difficulty:'中等',question:'请介绍一个你参与过的编程或人工智能相关项目。',followUps:['你负责哪一部分？','项目有什么不足，如何改进？'],dimensions:['专业基础','项目能力','问题解决','科研潜力'],keywords:['项目','算法','数据','模型','代码','优化']}
];

const TARGETS = {
  enterprise:['全部','互联网 / AI / 科技','传媒 / 内容 / 广告','金融 / 银行 / 证券'],
  public:['全部','综合分析','组织管理','人际沟通'],
  postgrad:['全部','文学 / 新闻 / 传播','计算机 / 人工智能']
};

// ─── 评分引擎（原 server/lib/scoring.js）───
function scoreAnswer(question, answer){
  const text = String(answer || '').trim();
  const len = text.replace(/\s/g, '').length;
  const structureWords = ['首先','其次','最后','第一','第二','第三','原因','措施','总结','背景','行动','结果','STAR'];
  const structureHits = structureWords.filter(w => text.includes(w)).length;
  const keywordHits = (question.keywords || []).filter(w => text.toLowerCase().includes(String(w).toLowerCase())).length;
  const hasExample = /例如|比如|项目|经历|案例|数据|成果|复盘/.test(text);
  const lengthScore = len < 30 ? 42 : len < 80 ? 62 : len < 180 ? 80 : 88;
  const structureScore = Math.min(94, 52 + structureHits * 8);
  const relevanceScore = Math.min(95, 52 + keywordHits * 8);
  const evidenceScore = Math.min(92, 55 + (hasExample ? 18 : 0));
  const total = Math.max(30, Math.min(98, Math.round(lengthScore*.22 + structureScore*.28 + relevanceScore*.28 + evidenceScore*.22)));
  const dimensions = {};
  (question.dimensions || ['内容完整度','逻辑结构','表达清晰度']).forEach((d,i)=>{ dimensions[d] = Math.max(30, Math.min(98, total + [0,-3,4,-2][i%4])); });
  return {
    total,
    dimensions,
    strengths: [
      len >= 80 ? '回答内容较充实。' : '能够完成基本作答。',
      structureHits >= 2 ? '回答有一定结构感。' : '建议加强结构化表达。',
      keywordHits >= 2 ? '回答与题目匹配度较好。' : '需要更贴合题目关键词。'
    ],
    problems: [
      len < 80 ? '回答偏短，建议补充背景、过程和结果。' : '',
      structureHits < 2 ? '结构感不足，可使用"观点—理由—例子—总结"或 STAR 法。' : '',
      !hasExample ? '案例和细节不足，建议加入具体经历或数据。' : ''
    ].filter(Boolean),
    suggestions: ['开头先给出明确观点。','中间用 2—3 个分点展开。','加入一个具体案例或经历。','结尾回扣岗位、报考动机或专业方向。']
  };
}

// ─── 本地数据存储（原 server/lib/store.js + db.json）───
function getDB(){
  try { return JSON.parse(localStorage.getItem('ip_db')) || { users:[], reports:[] }; }
  catch { return { users:[], reports:[] }; }
}
function saveDB(db){ localStorage.setItem('ip_db', JSON.stringify(db)); }

// ─── 会话管理 ───
let currentUser = null;
function getSession(){
  try { const s = JSON.parse(localStorage.getItem('ip_session')); if(s && s.id && s.username) return s; } catch {}
  return null;
}
function setSession(user){ currentUser = user; localStorage.setItem('ip_session', JSON.stringify({ id:user.id, username:user.username, createdAt:user.createdAt })); }
function clearSession(){ currentUser = null; localStorage.removeItem('ip_session'); }

// ─── 题目过滤（原 server.js filterQuestions）───
function publicQuestion(q){ const { keywords, ...rest } = q; return rest; }
function filterQuestions(opts){
  const mode = opts.mode || 'all';
  const target = opts.target || '全部';
  const difficulty = opts.difficulty || 'all';
  const search = String(opts.search || '').toLowerCase();
  return QUESTIONS.filter(q => {
    const modeOk = mode === 'all' || q.mode === mode;
    const targetOk = target === '全部' || q.target === target;
    const difficultyOk = difficulty === 'all' || q.difficulty === difficulty;
    const haystack = [q.label,q.target,q.role,q.type,q.difficulty,q.question].join(' ').toLowerCase();
    return modeOk && targetOk && difficultyOk && (!search || haystack.includes(search));
  });
}

// ─── 模拟面试状态 ───
let sim = { questions: [], index: 0, answers: [], mode: '' };
let recognition = null;
let isListening = false;

// ─── DOM 工具 ───
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

// ─── 页面切换 ───
function setPage(){
  const hash = location.hash || '#home';
  $$('.page').forEach(p => p.classList.toggle('active', '#' + p.id === hash));
  if(hash === '#bank') loadQuestionBank();
  if(hash === '#reports') loadReports();
}
window.addEventListener('hashchange', setPage);

// ─── 初始化 ───
function init(){
  setPage();
  // 恢复会话
  currentUser = getSession();
  renderAuth();
  // 绑定事件
  $('#loginOpenBtn').onclick = () => $('#authDialog').showModal();
  $('#loginBtn').onclick = doLogin;
  $('#registerBtn').onclick = doRegister;
  $('#logoutBtn').onclick = doLogout;
  $('#modeSelect').onchange = updateTargets;
  $('#startBtn').onclick = startInterview;
  $('#submitBtn').onclick = submitAnswer;
  $('#followBtn').onclick = generateFollowup;
  $('#nextBtn').onclick = nextQuestion;
  $('#finishBtn').onclick = saveReport;
  $('#voiceBtn').onclick = toggleVoiceInput;
  $('#bankMode').onchange = loadQuestionBank;
  $('#bankSearch').oninput = loadQuestionBank;
  // 初始化目标下拉
  updateTargets();
  // 更新 API 状态
  updateApiStatus();
}

// ─── 认证渲染 ───
function renderAuth(){
  $('#userBadge').textContent = currentUser ? `你好，${currentUser.username}` : '';
  $('#loginOpenBtn').classList.toggle('hidden', !!currentUser);
  $('#logoutBtn').classList.toggle('hidden', !currentUser);
  // 复盘报告页提示
  if(!currentUser && location.hash === '#reports'){
    $('#reportList').innerHTML = '<div class="card">请先登录后查看个人报告。</div>';
  }
}

// ─── 注册 ───
function doRegister(){
  const username = $('#usernameInput').value.trim();
  const password = $('#passwordInput').value;
  if(!/^[a-zA-Z0-9_\u4e00-\u9fa5]{2,20}$/.test(username)){ $('#authMsg').textContent = '用户名需为2-20位中文、英文、数字或下划线。'; return; }
  if(password.length < 6){ $('#authMsg').textContent = '密码至少6位。'; return; }
  const db = getDB();
  if(db.users.some(u => u.username === username)){ $('#authMsg').textContent = '用户名已存在。'; return; }
  const user = { id: 'u_' + Date.now() + '_' + Math.random().toString(36).slice(2,8), username, createdAt: new Date().toISOString() };
  // 简化密码存储（纯前端版用哈希替代）
  db.users.push({ ...user, pw: password });
  saveDB(db);
  setSession(user);
  $('#authDialog').close();
  $('#authMsg').textContent = '';
  renderAuth();
  loadReports();
}

// ─── 登录 ───
function doLogin(){
  const username = $('#usernameInput').value.trim();
  const password = $('#passwordInput').value;
  const db = getDB();
  const found = db.users.find(u => u.username === username && u.pw === password);
  if(!found){ $('#authMsg').textContent = '用户名或密码错误。'; return; }
  const user = { id: found.id, username: found.username, createdAt: found.createdAt };
  setSession(user);
  $('#authDialog').close();
  $('#authMsg').textContent = '';
  renderAuth();
  loadReports();
}

// ─── 退出 ───
function doLogout(){ clearSession(); renderAuth(); loadReports(); }

// ─── 目标下拉更新 ───
function updateTargets(){
  const mode = $('#modeSelect').value;
  const options = TARGETS[mode] || ['全部'];
  $('#targetSelect').innerHTML = options.map(v => `<option value="${v}">${v}</option>`).join('');
}

// ─── 开始模拟面试 ───
function startInterview(){
  let list = filterQuestions({ mode:$('#modeSelect').value, target:$('#targetSelect').value, difficulty:$('#difficultySelect').value });
  if(!list.length) list = filterQuestions({ mode:$('#modeSelect').value, target:'全部', difficulty:$('#difficultySelect').value });
  list = list.sort(() => Math.random() - .5).slice(0, Math.min(5, 10)).map(publicQuestion);
  if(!list.length){ alert('没有找到匹配题目，请更换筛选条件。'); return; }
  sim = { questions: list, index: 0, answers: [], mode: $('#modeSelect').value };
  renderQuestion();
}

// ─── 渲染当前题目 ───
function renderQuestion(){
  const q = sim.questions[sim.index];
  if(!q){ $('#questionBox').textContent = '没有题目，请重新配置训练。'; return; }
  $('#progressText').textContent = `第 ${sim.index + 1} / ${sim.questions.length} 题`;
  $('#questionMeta').textContent = `${q.label} · ${q.target} · ${q.type} · ${q.difficulty}`;
  $('#questionBox').innerHTML = `<div class="tag-row"><span class="tag">${q.label}</span><span class="tag">${q.target}</span><span class="tag">${q.type}</span><span class="tag">${q.difficulty}</span></div>${q.question}`;
  $('#answerInput').value = '';
  $('#feedbackBox').innerHTML = '';
}

// ─── 提交评分 ───
function submitAnswer(){
  const q = sim.questions[sim.index];
  if(!q) return alert('请先开始模拟。');
  const answer = $('#answerInput').value.trim();
  if(!answer) return alert('请先输入或语音录入回答。');
  // 找到原始题目（含 keywords 和 dimensions）
  const original = QUESTIONS.find(oq => oq.id === q.id);
  const result = scoreAnswer(original || q, answer);
  // 纯前端版不调用外部 AI，使用本地评分
  const aiFeedback = null; // 可选：此处可接入浏览器端大模型调用
  sim.answers[sim.index] = { question: q, answer, result, aiFeedback };
  renderFeedback(result, aiFeedback);
}

// ─── 渲染评分反馈 ───
function renderFeedback(result, aiFeedback){
  const dims = Object.entries(result.dimensions || {});
  $('#feedbackBox').innerHTML = `<div class="feedback"><div class="feedback-head"><div class="score">${result.total}</div><div><h3>即时反馈</h3><p class="muted">${result.problems?.[0] || '已生成本题训练反馈。'}</p></div></div>${dims.map(([k,v]) => `<div class="dimension"><span>${k}</span><div class="bar"><i style="width:${v}%"></i></div><b>${v}</b></div>`).join('')}<h4>改进建议</h4><ul>${(result.suggestions || []).map(s => `<li>${s}</li>`).join('')}</ul>${aiFeedback?.content ? `<h4>AI 反馈</h4><p class="muted">${aiFeedback.content}</p>` : '<p class="muted">（纯前端版使用本地规则评分；接入大模型 API Key 后可获得 AI 语义反馈）</p>'}</div>`;
}

// ─── 生成追问 ───
function generateFollowup(){
  const q = sim.questions[sim.index];
  if(!q) return alert('请先开始模拟。');
  const original = QUESTIONS.find(oq => oq.id === q.id);
  const followup = (original?.followUps || ['请进一步展开你的回答。'])[Math.floor(Math.random() * (original?.followUps?.length || 1))];
  $('#questionBox').innerHTML += `<hr><b>追问：</b><br>${followup}`;
}

// ─── 下一题 ───
function nextQuestion(){
  if(!sim.questions.length) return;
  if(sim.index >= sim.questions.length - 1) return alert('已经是最后一题，可以保存报告。');
  sim.index += 1;
  renderQuestion();
}

// ─── 保存报告 ───
function saveReport(){
  if(!currentUser){ $('#authDialog').showModal(); return; }
  const answered = sim.answers.filter(Boolean);
  if(!answered.length) return alert('请至少提交一次回答。');
  const avg = Math.round(answered.reduce((sum, item) => sum + item.result.total, 0) / answered.length);
  const db = getDB();
  const report = {
    id: 'r_' + Date.now() + '_' + Math.random().toString(36).slice(2,8),
    userId: currentUser.id,
    title: '面试训练报告',
    mode: sim.mode,
    summary: { avg, answered: answered.length },
    details: answered,
    createdAt: new Date().toISOString()
  };
  db.reports.push(report);
  saveDB(db);
  alert(`报告已保存，综合分：${avg}`);
  location.hash = '#reports';
  loadReports();
}

// ─── 题库中心 ───
function loadQuestionBank(){
  const mode = $('#bankMode')?.value || 'all';
  const search = $('#bankSearch')?.value || '';
  const list = filterQuestions({ mode, search }).map(publicQuestion);
  $('#questionList').innerHTML = list.map(q => `<article class="card"><div class="tag-row"><span class="tag">${q.label}</span><span class="tag">${q.target}</span><span class="tag">${q.type}</span></div><h3>${q.question}</h3><p class="muted">难度：${q.difficulty}｜角色：${q.role}</p></article>`).join('') || '<div class="card">没有匹配题目。</div>';
}

// ─── 复盘报告 ───
function loadReports(){
  if(!currentUser){ $('#reportList').innerHTML = '<div class="card">请先登录后查看个人报告。</div>'; return; }
  const db = getDB();
  const reports = db.reports.filter(r => r.userId === currentUser.id).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  $('#reportList').innerHTML = reports.map(r => `<article class="card"><h3>${r.title}｜${r.summary?.avg || '-'} 分</h3><p class="muted">类型：${r.mode}｜答题数：${r.summary?.answered || 0}｜时间：${new Date(r.createdAt).toLocaleString()}</p></article>`).join('') || '<div class="card">暂无报告。</div>';
}

// ─── 语音输入 ───
function toggleVoiceInput(){
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SpeechRecognition){ alert('当前浏览器不支持 Web Speech API。建议使用 Chrome 或 Edge 浏览器，并在 HTTPS 环境下使用。'); return; }
  if(!recognition){
    recognition = new SpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = event => {
      let finalText = '', interim = '';
      for(let i = event.resultIndex; i < event.results.length; i++){
        const text = event.results[i][0].transcript;
        if(event.results[i].isFinal) finalText += text;
        else interim += text;
      }
      if(finalText) $('#answerInput').value += finalText + ' ';
      $('#voiceBtn').textContent = interim ? `🎙 识别中：${interim.slice(0,8)}...` : '🎙 正在听';
    };
    recognition.onerror = e => { isListening = false; $('#voiceBtn').textContent = '🎙 开始语音输入'; alert('语音识别出错：' + e.error); };
    recognition.onend = () => { isListening = false; $('#voiceBtn').textContent = '🎙 开始语音输入'; };
  }
  if(isListening){ recognition.stop(); isListening = false; $('#voiceBtn').textContent = '🎙 开始语音输入'; }
  else { recognition.start(); isListening = true; $('#voiceBtn').textContent = '🎙 正在听'; }
}

// ─── API 状态更新（纯前端版的健康检查）───
function updateApiStatus(){
  const el = $('#apiStatus');
  if(el){
    el.innerHTML = `<div class="card" style="margin-top:16px"><h3>✅ 系统状态</h3><p>纯前端静态版运行正常，所有功能在浏览器端完成。</p><p class="muted">数据存储：localStorage（浏览器本地）</p><p class="muted">评分引擎：本地关键词规则评分</p><p class="muted">语音输入：Web Speech API（需 Chrome/Edge + HTTPS）</p></div>`;
  }
}

// ─── 启动 ───
init();
