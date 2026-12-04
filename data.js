// CSE-D Consolidated Student List: CIA-I (50) + CIA-II (50) = Total (100)
// Course: MC23303 / MC23302 - Human Values and Gender Equality (HVGE)
// Evaluated & Verified by: Mr.M.Ragul TRA-CSE

const COURSE_INFO = {
  college: "PAAVAI ENGINEERING COLLEGE (AUTONOMOUS)",
  location: "Namakkal, Tamil Nadu",
  department: "Department of Computer Science and Engineering",
  section: "CSE - D",
  subjectCode: "MC23303",
  subjectName: "Human Values and Gender Equality (HVGE)",
  maxInternal: 50,
  maxTotal: 100,
  passTotal: 50,
  evaluator: "Mr.M.Ragul TRA-CSE"
};

const CLOUD_CONFIG = {
  enabled: true,
  binId: "6b1189e19ae09061bb950891",
  apiKey: "$2a$10$h4UuwEB1FLH0HFDvEO5LI.HQ0eBs82I44TkGXU66XzipMIT.UoN9G"
};

const defaultStudents = [
  { sno: 1,  reg: "622125104189", name: "PRAVEEN S",              aim: "Software Engineer", cia1: 25,   cia2: 25,   password: "", viewedResult: false },
  { sno: 2,  reg: "622125104190", name: "PRAVEEN T",              aim: "Software Engineer", cia1: 11,   cia2: "AB", password: "", viewedResult: false },
  { sno: 3,  reg: "622125104191", name: "PRAVEENA K",             aim: "Software Engineer", cia1: 33,   cia2: 38,   password: "", viewedResult: false },
  { sno: 4,  reg: "622125104192", name: "PRAWIN BALAJI R P",      aim: "Software Engineer", cia1: 25,   cia2: 25,   password: "", viewedResult: false },
  { sno: 5,  reg: "622125104193", name: "PREENAA W D",            aim: "Software Engineer", cia1: 29,   cia2: 30,   password: "", viewedResult: false },
  { sno: 6,  reg: "622125104194", name: "PREM KUMAR R",           aim: "Software Engineer", cia1: 25,   cia2: 27,   password: "", viewedResult: false },
  { sno: 7,  reg: "622125104195", name: "PREMKUMAR K",            aim: "Software Engineer", cia1: 18,   cia2: 32,   password: "", viewedResult: false },
  { sno: 8,  reg: "622125104196", name: "PREMKUMAR R",            aim: "Software Engineer", cia1: 23,   cia2: 27,   password: "", viewedResult: false },
  { sno: 9,  reg: "622125104197", name: "PRIYANKA R",             aim: "Software Engineer", cia1: 29,   cia2: 37,   password: "", viewedResult: false },
  { sno: 10, reg: "622125104198", name: "RAGHUL S",               aim: "Software Engineer", cia1: 16,   cia2: 26,   password: "", viewedResult: false },
  { sno: 11, reg: "622125104199", name: "RAGUMAN V",              aim: "Software Engineer", cia1: 25,   cia2: 26,   password: "", viewedResult: false },
  { sno: 12, reg: "622125104200", name: "RAHIL DHARVEES DHEEN P", aim: "Software Engineer", cia1: 26,   cia2: 26,   password: "", viewedResult: false },
  { sno: 13, reg: "622125104201", name: "RAJASABARI P",           aim: "Software Engineer", cia1: 26,   cia2: 25,   password: "", viewedResult: false },
  { sno: 14, reg: "622125104202", name: "RAKSHITH J",             aim: "Software Engineer", cia1: 24,   cia2: 31,   password: "", viewedResult: false },
  { sno: 15, reg: "622125104203", name: "RAMANI K",               aim: "Software Engineer", cia1: 28,   cia2: 36,   password: "", viewedResult: false },
  { sno: 16, reg: "622125104204", name: "RAMU P",                 aim: "Software Engineer", cia1: 26,   cia2: 29,   password: "", viewedResult: false },
  { sno: 17, reg: "622125104205", name: "REENA K",                aim: "Software Engineer", cia1: 31,   cia2: 35,   password: "", viewedResult: false },
  { sno: 18, reg: "622125104206", name: "RENITA D",               aim: "Software Engineer", cia1: 30,   cia2: 34,   password: "", viewedResult: false },
  { sno: 19, reg: "622125104207", name: "RENUGA SRI V",           aim: "Software Engineer", cia1: 25,   cia2: 27,   password: "", viewedResult: false },
  { sno: 20, reg: "622125104208", name: "RENUPRIYA M",            aim: "Software Engineer", cia1: 29,   cia2: 33,   password: "", viewedResult: false },
  { sno: 21, reg: "622125104209", name: "RISHIKANTH S",           aim: "Software Engineer", cia1: 25,   cia2: 26,   password: "", viewedResult: false },
  { sno: 22, reg: "622125104210", name: "RISHI KESAVAN V M",      aim: "Software Engineer", cia1: 15,   cia2: 22,   password: "", viewedResult: false },
  { sno: 23, reg: "622125104211", name: "RITHICK V",              aim: "Software Engineer", cia1: 15,   cia2: 20,   password: "", viewedResult: false },
  { sno: 24, reg: "622125104212", name: "RITHIKA S",              aim: "Software Engineer", cia1: 26,   cia2: 35,   password: "", viewedResult: false },
  { sno: 25, reg: "622125104213", name: "RITHIKA SRI M P",        aim: "Software Engineer", cia1: 29,   cia2: 35,   password: "", viewedResult: false },
  { sno: 26, reg: "622125104214", name: "RITHISH KUMAR P",        aim: "Software Engineer", cia1: 25,   cia2: 25,   password: "", viewedResult: false },
  { sno: 27, reg: "622125104215", name: "RITIKA T",               aim: "Software Engineer", cia1: 36,   cia2: 36,   password: "", viewedResult: false },
  { sno: 28, reg: "622125104216", name: "RIYA V",                 aim: "Software Engineer", cia1: 29,   cia2: 35,   password: "", viewedResult: false },
  { sno: 29, reg: "622125104217", name: "SACHIN D",               aim: "Software Engineer", cia1: 25,   cia2: 26,   password: "", viewedResult: false },
  { sno: 30, reg: "622125104218", name: "SACHIN G",               aim: "Software Engineer", cia1: 23,   cia2: 27,   password: "", viewedResult: false },
  { sno: 31, reg: "622125104219", name: "SADHANA A",              aim: "Software Engineer", cia1: 25,   cia2: 27,   password: "", viewedResult: false },
  { sno: 32, reg: "622125104221", name: "SAHANA M",               aim: "Software Engineer", cia1: 26,   cia2: 29,   password: "", viewedResult: false },
  { sno: 33, reg: "622125104222", name: "SAHILRAJ S",             aim: "Software Engineer", cia1: 26,   cia2: 27,   password: "", viewedResult: false },
  { sno: 34, reg: "622125104223", name: "SAKTHI G",               aim: "Software Engineer", cia1: 11,   cia2: 12,   password: "", viewedResult: false },
  { sno: 35, reg: "622125104224", name: "SANGEERTHANA I",         aim: "Software Engineer", cia1: 34,   cia2: 33,   password: "", viewedResult: false },
  { sno: 36, reg: "622125104225", name: "SANJAI KUMAR S",         aim: "Software Engineer", cia1: 25,   cia2: 25,   password: "", viewedResult: false },
  { sno: 37, reg: "622125104226", name: "SANJAI M",               aim: "Software Engineer", cia1: 25,   cia2: 25,   password: "", viewedResult: false },
  { sno: 38, reg: "622125104227", name: "SANJAY A",               aim: "Software Engineer", cia1: 27,   cia2: 27,   password: "", viewedResult: false },
  { sno: 39, reg: "622125104228", name: "SANJAY KUMAR K P",       aim: "Software Engineer", cia1: 10,   cia2: 25,   password: "", viewedResult: false },
  { sno: 40, reg: "622125104230", name: "SANJAY S",               aim: "Software Engineer", cia1: 23,   cia2: 30,   password: "", viewedResult: false },
  { sno: 41, reg: "622125104231", name: "SANJAY SURIYA E",        aim: "Software Engineer", cia1: 29,   cia2: 31,   password: "", viewedResult: false },
  { sno: 42, reg: "622125104232", name: "SANTHANA PARVATHY G",    aim: "Software Engineer", cia1: 29,   cia2: "AB", password: "", viewedResult: false },
  { sno: 43, reg: "622125104233", name: "SANTHINI P",             aim: "Software Engineer", cia1: 33,   cia2: 39,   password: "", viewedResult: false },
  { sno: 44, reg: "622125104234", name: "SANTHOSH C",             aim: "Software Engineer", cia1: 25,   cia2: 27,   password: "", viewedResult: false },
  { sno: 45, reg: "622125104235", name: "SANTHOSH K",             aim: "Software Engineer", cia1: 28,   cia2: 29,   password: "", viewedResult: false },
  { sno: 46, reg: "622125104236", name: "SANTHOSH P",             aim: "Software Engineer", cia1: 20,   cia2: 26,   password: "", viewedResult: false },
  { sno: 47, reg: "622125104237", name: "SANTHOSH S",             aim: "Software Engineer", cia1: 18,   cia2: 32,   password: "", viewedResult: false },
  { sno: 48, reg: "622125104238", name: "SANTHOSH S",             aim: "Software Engineer", cia1: 18,   cia2: 33,   password: "", viewedResult: false },
  { sno: 49, reg: "622125104239", name: "SANTHOSHJOSHWA K",       aim: "Software Engineer", cia1: "AB", cia2: 9,    password: "", viewedResult: false },
  { sno: 50, reg: "622125104241", name: "SASIHARAN G",            aim: "Software Engineer", cia1: 25,   cia2: 31,   password: "", viewedResult: false },
  { sno: 51, reg: "622125104242", name: "SATHISHKANNAN S K",      aim: "Software Engineer", cia1: 16,   cia2: 20,   password: "", viewedResult: false },
  { sno: 52, reg: "622125104243", name: "SATHYAN A S",            aim: "Software Engineer", cia1: 12,   cia2: 7,    password: "", viewedResult: false },
  { sno: 53, reg: "622125104244", name: "SELVAKAMALESH V S",      aim: "Software Engineer", cia1: 6,    cia2: 5,    password: "", viewedResult: false },
  { sno: 54, reg: "622125104245", name: "SENBHAKELAVARASI S",     aim: "Software Engineer", cia1: 29,   cia2: 36,   password: "", viewedResult: false },
  { sno: 55, reg: "622125104246", name: "SENTHIL NATHAN R",       aim: "Software Engineer", cia1: 9,    cia2: 11,   password: "", viewedResult: false },
  { sno: 56, reg: "622125104247", name: "SEVVELDHAS A",           aim: "Software Engineer", cia1: 27,   cia2: 23,   password: "", viewedResult: false },
  { sno: 57, reg: "622125104248", name: "SHAFIYA A",              aim: "Software Engineer", cia1: 32,   cia2: 34,   password: "", viewedResult: false },
  { sno: 58, reg: "622125104249", name: "SHAM C",                 aim: "Software Engineer", cia1: 8,    cia2: 17,   password: "", viewedResult: false },
  { sno: 59, reg: "622125104250", name: "SHAM J",                 aim: "Software Engineer", cia1: "AB", cia2: "AB", password: "", viewedResult: false },
  { sno: 60, reg: "622125104251", name: "SHRINITHI PV",           aim: "Software Engineer", cia1: 32,   cia2: "AB", password: "", viewedResult: false }
];

const STORAGE_KEY = "paavai_csed_hvge_final_v26";
const AUTH_BACKUP_KEY = "paavai_csed_auth_backup_v1";

function getNumericMark(val) {
  if (val === "AB" || val === "ab" || val === null || val === undefined || val === "") return 0;
  if (typeof val === "string" && val.toUpperCase().startsWith("AB")) return 0;
  const n = Number(val);
  return isNaN(n) ? 0 : n;
}

function getCombinedTotal(student) {
  const c1 = student.cia1 !== undefined ? getNumericMark(student.cia1) : getNumericMark(student.hvge);
  const c2 = getNumericMark(student.cia2);
  return c1 + c2;
}

function normalizeStudent(st) {
  const base = defaultStudents.find(d => String(d.reg).trim() === String(st.reg).trim());
  const cia1 = st.cia1 !== undefined ? st.cia1 : (st.hvge !== undefined ? st.hvge : (base ? base.cia1 : 0));
  const cia2 = st.cia2 !== undefined ? st.cia2 : (base ? base.cia2 : 0);
  const cleanPass = st.password === "1234" ? "" : (st.password || "");
  return {
    ...st,
    reg: String(st.reg).trim(),
    name: String(st.name || (base ? base.name : "")).trim().toUpperCase(),
    cia1,
    cia2,
    password: cleanPass,
    viewedResult: Boolean(st.viewedResult)
  };
}

function getStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultStudents));
      return JSON.parse(JSON.stringify(defaultStudents));
    }
    return JSON.parse(raw).map(normalizeStudent);
  } catch (e) {
    return JSON.parse(JSON.stringify(defaultStudents));
  }
}

async function saveStudents(list) {
  const normalized = list.map(normalizeStudent);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  if (CLOUD_CONFIG.enabled) {
    return await pushToCloud(normalized);
  }
  return true;
}

async function syncFromCloud() {
  if (!CLOUD_CONFIG.enabled) return getStudents();
  try {
    const localList = getStudents();
    const backupMap = JSON.parse(localStorage.getItem(AUTH_BACKUP_KEY) || "{}");

    const res = await fetch(`https://api.jsonbin.io/v3/b/${CLOUD_CONFIG.binId}/latest`, {
      method: "GET",
      headers: {
        "X-Master-Key": CLOUD_CONFIG.apiKey,
        "X-Bin-Meta": "false"
      }
    });

    if (!res.ok) return localList;
    const record = await res.json();

    if (Array.isArray(record) && record.length > 0 && record[0].init === true) {
      await pushToCloud(localList);
      return localList;
    }

    if (Array.isArray(record) && record.length > 0 && record[0].reg) {
      const merged = [];
      const seenRegs = new Set();

      localList.forEach(lItem => {
        const regKey = String(lItem.reg).trim();
        if (!regKey || seenRegs.has(regKey)) return;
        seenRegs.add(regKey);

        const cMatch = record.find(c => String(c.reg).trim() === regKey);
        const bMatch = backupMap[regKey];
        merged.push(normalizeStudent({
          ...(cMatch || {}),
          ...lItem,
          reg: regKey,
          aim: lItem.aim || (cMatch && cMatch.aim) || (bMatch && bMatch.aim) || "Software Engineer",
          password: lItem.password || (cMatch && cMatch.password) || (bMatch && bMatch.password) || "",
          viewedResult: Boolean(lItem.viewedResult || (cMatch && cMatch.viewedResult))
        }));
      });

      record.forEach(cItem => {
        const regKey = String(cItem.reg).trim();
        if (!seenRegs.has(regKey)) {
          seenRegs.add(regKey);
          const bMatch = backupMap[regKey];
          merged.push(normalizeStudent({
            ...cItem,
            reg: regKey,
            aim: cItem.aim || (bMatch && bMatch.aim) || "Software Engineer",
            password: cItem.password || (bMatch && bMatch.password) || "",
            viewedResult: Boolean(cItem.viewedResult)
          }));
        }
      });

      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return merged;
    }
  } catch (err) {
    console.warn("Cloud sync fallback to local:", err);
  }
  return getStudents();
}

async function pushToCloud(list) {
  if (!CLOUD_CONFIG.enabled) return false;
  try {
    const res = await fetch(`https://api.jsonbin.io/v3/b/${CLOUD_CONFIG.binId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": CLOUD_CONFIG.apiKey
      },
      body: JSON.stringify(list)
    });
    if (!res.ok) {
      console.error("JSONBin PUT error:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error("Cloud update error:", err);
    return false;
  }
}
