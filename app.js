const topics = [
  { priority: 1, title: "就业优先战略下应用型本科劳动教育促进学生职业能力提升研究", type: "教学改革 / 案例研究", method: "问卷 + 访谈 + 课程案例", channel: "普通本科高校学报；教育教学类普通CN；中国教育报理论版可改写", reward: "0.3 / 0.03 / 1.5", difficulty: "中", material: "学生就业观问卷、课程任务、访谈10-15人、课堂照片/记录", risk: "不要写成就业政策综述，必须有学生能力变化或课程证据" },
  { priority: 2, title: "“十五五”背景下高校劳动教育与社会课堂融合机制研究", type: "理论 + 实践路径", method: "案例研究", channel: "河北日报理论版；普通CN；本科学报", reward: "0.8 / 0.03 / 0.3", difficulty: "低-中", material: "校内劳动课程、校外实践、社会服务记录", risk: "题目不要过大，建议限定民办应用型本科" },
  { priority: 3, title: "乡村振兴视域下高校劳动教育实践基地课程化建设研究", type: "实践育人 / 基地建设", method: "案例研究 + 访谈", channel: "职业教育 / 高等教育 / 本科学报", reward: "0.03 / 0.3", difficulty: "中", material: "实践基地介绍、活动流程、基地反馈、学生反思", risk: "没有基地就先改成校地协同实践" },
  { priority: 4, title: "数字化赋能高校劳动教育过程性评价的实践探索", type: "教改 / 课程评价", method: "行动研究", channel: "教育技术 + 教改普通CN；本科学报", reward: "0.03 / 0.3", difficulty: "中", material: "线上任务数据、评价量表、学生作品、教师观察表", risk: "数字化不能只写平台，要有评价指标和使用流程" },
  { priority: 5, title: "民办应用型本科劳动教育课程建设的现实困境与优化路径", type: "问题研究", method: "文献 + 案例", channel: "民办教育 / 高教类普通CN；本科学报", reward: "0.03 / 0.3", difficulty: "低", material: "学校课程设置、教师访谈、学生反馈", risk: "容易空泛，建议加河北工程技术学院个案" },
  { priority: 6, title: "劳动精神融入大学生就业观教育的路径研究", type: "理论版 / 思政教育", method: "文本分析 + 访谈", channel: "河北日报理论版；中国教育报理论版；普通CN", reward: "0.8 / 1.5 / 0.03", difficulty: "低-中", material: "学生就业观访谈、就业指导课程材料、典型案例", risk: "报纸版要短、观点鲜明；期刊版要补文献综述" },
  { priority: 7, title: "产教融合背景下劳动教育与专业实践协同育人机制研究", type: "教改 / 产教融合", method: "案例研究", channel: "职业教育类期刊；本科学报", reward: "0.03 / 0.3", difficulty: "中-高", material: "专业实训、企业导师反馈、课程方案", risk: "需要联合专业课教师掌握实训材料" },
  { priority: 8, title: "新质生产力背景下大学生劳动素养结构及培育路径研究", type: "理论 + 调查", method: "问卷研究", channel: "高教 / 思政普通CN；中文核心冲刺", reward: "0.03 / 1.5", difficulty: "高", material: "自编量表预测试，100份以上问卷更稳", risk: "概念容易空，必须界定劳动素养维度" },
  { priority: 9, title: "高校公益劳动课程化的实施困境与改进策略", type: "教学实践", method: "行动研究", channel: "普通CN；本科学报", reward: "0.03 / 0.3", difficulty: "低", material: "公益劳动安排、学生评价、反思文本", risk: "不要只写活动总结，要有课程目标、评价和改进" },
  { priority: 10, title: "河北地方产业需求导向下应用型本科劳动教育实践项目设计研究", type: "地方服务 / 应用型本科", method: "案例研究", channel: "河北类学报；职教 / 高教普通CN", reward: "0.03 / 0.3", difficulty: "中", material: "河北产业政策、学校专业群、劳动项目设计", risk: "要把河北产业与学校专业对应起来" }
];

const policies = [
  ["《实施就业优先战略“十五五”规划》", "2026-06-11印发，2026-06-29公开", "高质量充分就业、技能培训、就业观念引导、高校毕业生就业。", "劳动教育促进职业能力、就业观和劳动精神培育。", "https://www.mee.gov.cn/zcwj/gwywj/202606/t20260629_1160415.shtml"],
  ["中共中央关于制定“十五五”规划的建议", "2025-11-03公开转载", "加强劳动教育，促进思政课堂和社会课堂融合。", "高校劳动教育与社会课堂融合机制。", "https://yjs.hebei.gov.cn/news/zxzc/2025-11-03/2871.html"],
  ["河北省2026年政府工作报告", "2026-01-26报告，2026-02-02公开", "十五五开局、乡村振兴、就业优先、教育公共服务。", "民办应用型高校劳动教育服务河北发展。", "https://www.hebei.gov.cn/columns/580d0301-2e0b-4152-9dd1-7d7f4e0f4980/202602/02/87e9bcd8-8ea5-4134-8b54-f006ab87337b.html"],
  ["河北省加快推进教育数字化实施方案（2025-2027年）", "2025-10-22报道", "增加劳动教育数字资源供给，AI+教育场景。", "数字化赋能劳动教育过程评价。", "https://www.edu.cn/xxh/focus/df/202510/t20251022_2695689.shtml"],
  ["教育强国建设规划纲要（2024-2035年）", "2025-01-19公开", "劳动教育、职业启蒙、产教融合、应用型本科发展。", "民办应用型本科劳动教育课程建设。", "https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1778/202501/t20250119_1176193.html"],
  ["大中小学劳动教育指导纲要（试行）", "2020-07-07印发", "普通高校劳动教育纳入人才培养方案，强调实践锻炼。", "劳动教育课程实践化实施。", "https://www.moe.gov.cn/srcsite/A26/jcj_kcjcgh/202007/t20200715_472808.html"]
];

const journals = [
  ["A 冲刺", "中文核心、CSSCI扩展、AMI等高质量社科教育类期刊", "有数据、有项目、有成熟论文后再冲。拒稿率高、周期长。"],
  ["B 稳妥提升", "普通本科高校学报正刊", "最适合作为第一阶段目标。重点找教育教学、应用型本科、思政/劳动教育栏目。"],
  ["C 实用发表", "教育教学改革、职业教育、高等教育、民办教育类普通CN", "适合课堂实践、课程建设、案例研究。必须核验官网和正刊。"],
  ["D 理论传播", "河北日报理论版、中国教育报理论版、科技日报理论版", "适合政策解读型短文，见效快，奖励较高。"],
  ["E 会议报告", "教育部教指委/国家级学会/协会会议报告", "适合先展示，再扩写期刊论文。会议论文集不等于期刊。"]
];

const checks = [
  ["选刊前", "在国家新闻出版署核验期刊名称、CN号、主管/主办单位", "名称、CN号、出版地必须一致"],
  ["选刊前", "在CNKI/万方/维普核对收录、最近刊期、栏目方向", "不要只看搜索引擎结果"],
  ["选刊前", "从主办单位官网或版权页进入投稿系统/邮箱", "优先投稿系统；邮箱必须与版权页一致"],
  ["选刊前", "向学校科研处确认该刊/报纸/会议是否认可", "尤其是普通CN、会议、报纸理论版"],
  ["投稿前", "确认文章不是工作总结：有研究问题、方法、材料、分析", "至少有问卷、访谈、文本或案例材料之一"],
  ["投稿前", "参考文献按GB/T 7714整理，近五年文献占比合理", "政策2-4篇，学术文献12-20篇较稳"],
  ["投稿中", "不通过个人微信、QQ、中介邮箱投稿", "凡称保发、加急、内部渠道，一律避开"],
  ["缴费前", "确认版面费收款单位与期刊主办/出版单位一致", "不要向个人账户转账"],
  ["见刊后", "保存封面、目录、正文、版权页、检索页", "用于学校科研奖励申报"]
];

const articleTemplates = {
  employment: {
    title: "以劳动教育涵养大学生正确就业观",
    body: `就业是最基本的民生，也是高校立德树人成效的重要体现。进入“十五五”时期，高质量充分就业被放在更加突出的位置，高校毕业生就业工作也从单纯的岗位匹配，进一步转向价值引导、能力塑造和成长支持的系统工程。对应用型本科高校而言，劳动教育不只是课程体系中的一个模块，更是引导大学生理解劳动价值、提升实践能力、形成正确择业观的重要载体。

一、把劳动价值教育融入就业观培育

部分大学生在就业选择中容易出现重岗位标签、轻成长过程，重短期待遇、轻职业积累的倾向。劳动教育的价值正在于帮助学生重新理解“劳动”与“成才”的关系。通过生产劳动、服务性劳动、校园劳动和社会实践，学生能够在真实任务中体会岗位责任、规则意识和协作精神，进而认识到职业没有高低贵贱之分，关键在于能否在具体劳动中创造价值、服务社会、实现自我。

因此，高校劳动教育不能停留在一般性号召上，而应与就业指导、生涯教育和专业实践协同设计。课堂上讲清劳动精神、劳模精神、工匠精神，实践中安排有目标、有过程、有评价的劳动任务，反思中引导学生把劳动体验转化为职业认知。这样，劳动教育才能从“完成活动”转向“促进成长”。

二、以实践任务提升学生就业能力

应用型本科高校的学生培养目标，决定了劳动教育必须突出实践性和应用性。劳动教育课程可以围绕学生未来职业发展所需的通用能力进行设计，例如责任意识、沟通协作、问题解决、组织执行、服务意识和安全规范等。学生在完成校园服务、社区实践、乡村服务、专业相关劳动项目时，不仅是在参与劳动，也是在训练进入职场所必需的基本素养。

在课程实施中，可以把劳动教育任务分为三个层次：基础层面重在规则意识和岗位责任，提升层面重在团队协作和问题解决，拓展层面重在社会服务和职业体验。教师应通过任务单、过程记录、学生反思、同伴互评和教师评价，形成可追踪的课程证据。尤其要重视学生反思文本，让学生回答“我完成了什么任务、遇到什么困难、如何解决问题、对未来职业有什么新认识”。这些材料既能提高课程质量，也能为教学研究提供真实依据。

三、服务地方发展拓展劳动教育场景

河北正处在推进产业转型、乡村全面振兴和教育数字化发展的关键阶段。地方高校劳动教育应主动对接区域发展需要，把社会课堂作为课程实施的重要空间。围绕社区治理、乡村服务、劳动实践基地、校园公共服务和专业实训项目，学校可以设计一批具有地方特色的劳动教育项目，引导学生在服务地方中理解社会、认识职业、增强责任。

对民办应用型本科高校而言，这一路径尤其具有现实意义。一方面，学校可以通过劳动教育增强学生的职业适应能力；另一方面，也可以通过校地合作、校企合作、实践基地建设，提高人才培养与地方需求的匹配度。劳动教育与乡村振兴、基层服务、就业育人相结合，不是简单叠加政策概念，而是要把学生放到真实情境中，让他们在具体事务、具体岗位和具体问题中成长。

四、构建过程性评价机制

劳动教育要真正服务就业育人，必须建立过程性评价机制。评价内容不宜只看劳动时长和活动次数，还要关注学生在劳动过程中的态度、能力和反思。可从劳动认知、劳动技能、职业态度、团队协作、问题解决和社会责任六个维度设计评价指标，把教师观察、学生自评、同伴互评、实践单位反馈结合起来。

同时，可以适度运用数字化工具记录任务发布、过程反馈、作品提交和评价结果。数字化不是为了增加形式，而是为了让劳动教育过程可记录、可分析、可改进。通过持续积累数据，教师能够发现学生在职业认知和实践能力上的变化，也能够据此优化课程内容和实践安排。

劳动教育连接着学生的价值塑造、能力发展和未来就业。面向“十五五”时期高校毕业生高质量就业的新要求，应用型本科高校应把劳动教育作为就业育人的重要支点，推动劳动价值教育、实践能力培养、地方服务和过程评价有机融合。只有让学生在真实劳动中认识社会、理解职业、锤炼本领，劳动教育才能真正转化为促进学生成长成才的持久力量。`
  },
  digital: {
    title: "以数字化提升高校劳动教育过程性评价质量",
    body: `高校劳动教育重在实践，也难在评价。数字化工具可以帮助教师记录劳动任务、学生反馈和评价证据，但关键不是“上平台”，而是围绕劳动认知、实践能力、职业态度和社会责任建立清晰指标。应用型本科高校应以课程任务为基础，以学生反思和教师观察为证据，以持续改进为目标，推动劳动教育从活动化走向课程化、从结果记录走向过程育人。`
  },
  social: {
    title: "推动高校劳动教育与社会课堂深度融合",
    body: `劳动教育不能只在校园内部循环。面向“十五五”时期教育强国建设和地方发展需要，高校应把社区、乡村、企业和实践基地作为劳动教育的重要场景。通过真实任务、真实问题和真实反馈，学生能够在社会课堂中理解劳动价值、增强服务意识、提升职业能力。`
  }
};

const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
};

function renderTopics() {
  const q = document.querySelector("#topicSearch").value.trim().toLowerCase();
  const diff = document.querySelector("#difficultyFilter").value;
  const rows = topics.filter(item => {
    const text = Object.values(item).join(" ").toLowerCase();
    return (!q || text.includes(q)) && (!diff || item.difficulty.includes(diff));
  });
  document.querySelector("#topicGrid").innerHTML = rows.map(item => `
    <article class="topic-card">
      <div class="meta"><span class="tag">优先级 ${item.priority}</span><span class="tag">${item.type}</span><span class="tag">难度 ${item.difficulty}</span></div>
      <h3>${item.title}</h3>
      <p><strong>方法：</strong>${item.method}</p>
      <p><strong>渠道：</strong>${item.channel}</p>
      <p><strong>材料：</strong>${item.material}</p>
      <p><strong>避坑：</strong>${item.risk}</p>
    </article>
  `).join("");
}

function renderPolicy() {
  document.querySelector("#policyList").innerHTML = policies.map(row => `
    <article class="list-item">
      <h3>${row[0]}</h3>
      <p><strong>时间：</strong>${row[1]}</p>
      <p><strong>连接点：</strong>${row[2]}</p>
      <p><strong>可写角度：</strong>${row[3]}</p>
      <footer><a href="${row[4]}" target="_blank" rel="noreferrer">${row[4]}</a></footer>
    </article>
  `).join("");
}

function renderJournals() {
  document.querySelector("#journalList").innerHTML = journals.map(row => `
    <article class="list-item">
      <h3>${row[0]} · ${row[1]}</h3>
      <p>${row[2]}</p>
    </article>
  `).join("");
}

function renderChecks() {
  const state = store.get("paperWorkbenchChecks", {});
  document.querySelector("#checklistItems").innerHTML = checks.map((row, index) => `
    <label class="check-row">
      <input type="checkbox" data-check="${index}" ${state[index] ? "checked" : ""} />
      <strong>${row[0]}</strong>
      <div>${row[1]}<p>${row[2]}</p></div>
    </label>
  `).join("");
}

function renderTodos() {
  const todos = store.get("paperWorkbenchTodos", [
    { text: "确定第一篇论文题目", done: false },
    { text: "收集30份学生反思或访谈材料", done: false },
    { text: "在知网检索近五年劳动教育文献", done: false }
  ]);
  document.querySelector("#todoList").innerHTML = todos.map((todo, index) => `
    <div class="todo ${todo.done ? "done" : ""}">
      <input type="checkbox" data-todo="${index}" ${todo.done ? "checked" : ""} />
      <span>${todo.text}</span>
      <button data-del="${index}" title="删除">×</button>
    </div>
  `).join("");
  store.set("paperWorkbenchTodos", todos);
}

function switchView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === id));
  document.querySelectorAll(".nav-item").forEach(btn => btn.classList.toggle("active", btn.dataset.view === id));
  document.querySelector("#viewTitle").textContent = document.querySelector(`.nav-item[data-view="${id}"]`).textContent;
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});
document.querySelector("#topicSearch").addEventListener("input", renderTopics);
document.querySelector("#difficultyFilter").addEventListener("change", renderTopics);

document.querySelector("#checklistItems").addEventListener("change", event => {
  if (!event.target.matches("[data-check]")) return;
  const state = store.get("paperWorkbenchChecks", {});
  state[event.target.dataset.check] = event.target.checked;
  store.set("paperWorkbenchChecks", state);
});

document.querySelector("#todoList").addEventListener("change", event => {
  if (!event.target.matches("[data-todo]")) return;
  const todos = store.get("paperWorkbenchTodos", []);
  todos[event.target.dataset.todo].done = event.target.checked;
  store.set("paperWorkbenchTodos", todos);
  renderTodos();
});
document.querySelector("#todoList").addEventListener("click", event => {
  if (!event.target.matches("[data-del]")) return;
  const todos = store.get("paperWorkbenchTodos", []);
  todos.splice(Number(event.target.dataset.del), 1);
  store.set("paperWorkbenchTodos", todos);
  renderTodos();
});
document.querySelector("#addTodo").addEventListener("click", () => {
  const input = document.querySelector("#todoInput");
  const text = input.value.trim();
  if (!text) return;
  const todos = store.get("paperWorkbenchTodos", []);
  todos.push({ text, done: false });
  store.set("paperWorkbenchTodos", todos);
  input.value = "";
  renderTodos();
});

document.querySelector("#makeQuery").addEventListener("click", () => {
  const theme = document.querySelector("#cnkiTheme").value;
  const years = document.querySelector("#cnkiYear").value;
  const words = theme.split(" ");
  document.querySelector("#queryOutput").value = `主题 = (${words.map(w => `"${w}"`).join(" AND ")})\n时间 = ${years}\n文献类型 = 期刊\n排序 = 发表时间 / 被引频次\n建议再加：应用型本科 OR 民办高校 OR 河北 OR 就业育人`;
});

function currentArticleText() {
  const selected = articleTemplates[document.querySelector("#articleType").value];
  const target = document.querySelector("#articleTarget").value;
  const author = document.querySelector("#authorLine").value.trim();
  return `${selected.title}\n\n${author}\n目标渠道：${target}\n\n${selected.body}\n\n投稿前请补充：作者姓名、职称/职务、联系电话、邮箱；如投期刊版，请再补摘要、关键词和参考文献。`;
}

document.querySelector("#generateArticle").addEventListener("click", () => {
  document.querySelector("#articleOutput").value = currentArticleText();
});

document.querySelector("#downloadTxt").addEventListener("click", () => {
  const text = document.querySelector("#articleOutput").value || currentArticleText();
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "理论版文章投稿稿.txt";
  a.click();
  URL.revokeObjectURL(url);
});

document.querySelector("#downloadDoc").addEventListener("click", () => {
  const text = (document.querySelector("#articleOutput").value || currentArticleText())
    .split("\n")
    .map(line => line.trim() ? `<p>${line.replace(/[&<>]/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[s]))}</p>` : "<p>&nbsp;</p>")
    .join("");
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:SimSun,serif;font-size:12pt;line-height:1.8;}p{text-indent:2em;margin:0 0 8pt;}p:first-child{text-indent:0;text-align:center;font-size:18pt;font-weight:bold;}</style></head><body>${text}</body></html>`;
  const blob = new Blob(["\ufeff", html], { type: "application/msword;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "理论版文章投稿稿.doc";
  a.click();
  URL.revokeObjectURL(url);
});

document.querySelector("#exportBtn").addEventListener("click", () => {
  const payload = {
    todos: store.get("paperWorkbenchTodos", []),
    checks: store.get("paperWorkbenchChecks", {}),
    exportedAt: new Date().toISOString()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "劳动教育论文工作台记录.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.querySelector("#resetBtn").addEventListener("click", () => {
  if (!confirm("确认清空本地待办和核验记录？")) return;
  localStorage.removeItem("paperWorkbenchTodos");
  localStorage.removeItem("paperWorkbenchChecks");
  renderTodos();
  renderChecks();
});

renderTopics();
renderPolicy();
renderJournals();
renderChecks();
renderTodos();
document.querySelector("#articleOutput").value = currentArticleText();
