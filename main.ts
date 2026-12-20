import {StudyNotes} from './study-notes';
import { ChangeDetectorRef, Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { courses } from "./data";
import { StudyQuestion } from "./question";
import { Practice } from "./practice";
import { exampleRomaji, withRomaji } from "./romaji";
@Component({
  imports: [StudyNotes,StudyQuestion, Practice],
  selector: "academy-app",
  templateUrl: "app.html",
})
class App {
  courses = courses;
  levels = [
    "Beginner",
    "Elementary",
    "Intermediate",
    "Upper intermediate",
    "Advanced",
  ];
  nav = ["Study path", "Tests", "Notebook", "Contact us", "FAQ"];
  faqs = [
    {
      q: "What is the JLPT?",
      a: "The Japanese-Language Proficiency Test (JLPT) evaluates and certifies Japanese-language ability for non-native speakers. It has five levels, from N5 (beginner) to N1 (advanced). The test covers language knowledge, reading, and listening. It does not include a speaking or writing section.",
    },
    {
      q: "When can I take the JLPT?",
      a: "The JLPT is held twice a year, in July and December. Some cities outside Japan offer the test only once a year. Check the official JLPT site or your local host institution for the dates and registration window in your city.",
    },
    {
      q: "How many times can I take the JLPT?",
      a: "There is no limit on attempts. You can register again for a later July or December sitting, whether you passed, failed, or missed a previous test. Each attempt is a full new test: you must take every section again, and earlier section scores do not carry over.",
    },
    {
      q: "Can I skip a level?",
      a: "Yes. You do not need to take or pass N5 before N4, or any lower level before a higher one. You choose the level when you register. You can sit only one level on a given test day.",
    },
    {
      q: "What score do I need to pass?",
      a: "You must reach both the overall pass mark and the minimum score in every scoring section. Overall pass marks out of 180 are N5: 80, N4: 90, N3: 95, N2: 90, and N1: 100. If any section is below its minimum, the result is a fail even if the total is high.",
    },
    {
      q: "How long is the test?",
      a: "Approximate total times are N5: 90 minutes, N4: 115 minutes, N3: 140 minutes, N2: 155 minutes, and N1: 165 minutes. N1 and N2 combine vocabulary, grammar, and reading in one timed block. N3, N4, and N5 split vocabulary from grammar and reading.",
    },
    {
      q: "Does a JLPT certificate expire?",
      a: "The JLPT certificate itself does not expire. Some schools, employers, or visa programs may still ask for a recent result, so check the requirement of the institution that will receive your certificate.",
    },
    {
      q: "Who can take the JLPT?",
      a: "The test is open to non-native speakers of Japanese, with no age restriction from the organizers. Local host institutions may set extra registration rules, so confirm eligibility with the site where you plan to test.",
    },
    {
      q: "Which levels are available on this site?",
      a: "N5 is open now, with lessons, quick checks, and practice tests. N4, N3, N2, and N1 are coming soon. You can open those levels to see their pages; course content will appear there when each level is released.",
    },
  ];
  history: Record<string, string[]> = {};
  page = 0;
  readonly available = new Set([0]);
  level = 0;
  lesson = -1;

  answer = "";
  dark = false;
  motion = true;
  confirm = false;
  saved = true;
  done: string[] = [];
  notes: Record<string, string> = {};
  constructor(private cdr: ChangeDetectorRef) {
    try {
      const s = JSON.parse(localStorage.getItem("michi1") || "{}");
      for (const k of [
        "history",
        "done",
        "notes",
        "dark",
        "level",
        "motion",
      ] as const)
        if (k in s) Object.assign(this, { [k]: s[k] });
    } catch {
      this.saved = false;
    }
    this.readRoute();
    const syncView = () => {
      this.readRoute();
      this.cdr.detectChanges();
    };
    window.addEventListener("popstate", syncView);
  }
  save() {
    try {
      const { level, notes, dark, done, motion, history } = this;
      localStorage.setItem(
        "michi1",
        JSON.stringify({ level, notes, dark, done, motion, history }),
      );
      this.saved = true;
    } catch {
      this.saved = false;
    }
  }
  get ready() {
    return this.available.has(this.level);
  }
  get list() {
    return courses[this.level];
  }
  get item() {
    return this.list[this.lesson];
  }
  key(i: number) {
    return this.list[i].id;
  }
  has(i: number) {
    return this.done.includes(this.key(i));
  }
  get count() {
    return this.list.filter((_, i) => this.has(i)).length;
  }
  get next() {
    return this.list.findIndex((_, i) => !this.has(i));
  }
  get percent() {
    return Math.round((this.count * 100) / this.list.length);
  }
  path() {
    if (this.page === 4) return "/faq";
    if (this.page === 3) return "/contact";
    if (this.page === 5) return "/settings";
    const n = 5 - this.level;
    if (this.page === 1) return `/n${n}/tests`;
    if (this.page === 2) return `/n${n}/notebook`;
    if (this.page === 0 && this.lesson >= 0 && this.ready)
      return `/n${n}/lesson/${this.item.id}`;
    return `/n${n}`;
  }
  sync() {
    const next = this.path();
    if (location.pathname !== next) history.pushState(null, "", next);
  }
  readRoute() {
    if (location.hash.startsWith("#/")) {
      history.replaceState(null, "", location.hash.slice(1) + location.search);
    }
    const parts = decodeURIComponent(location.pathname)
      .split("/")
      .filter(Boolean);
    this.answer = "";
    this.confirm = false;
    this.lesson = -1;
    if (!parts.length) {
      this.level = 0;
      this.page = 0;
      history.replaceState(null, "", "/n5");
      window.scrollTo(0, 0);
      return;
    }
    const head = parts[0].toLowerCase();
    if (head === "faq") this.page = 4;
    else if (head === "contact") this.page = 3;
    else if (head === "settings") this.page = 5;
    else {
      const match = /^n([1-5])$/.exec(head);
      if (!match) {
        this.level = 0;
        this.page = 0;
        history.replaceState(null, "", "/n5");
        window.scrollTo(0, 0);
        return;
      }
      this.level = 5 - Number(match[1]);
      const rest = parts[1];
      if (rest === "tests") this.page = 1;
      else if (rest === "notebook") this.page = 2;
      else if (rest === "lesson" && this.ready && parts[2]) {
        this.page = 0;
        this.lesson = this.list.findIndex((t) => t.id === parts[2]);
        if (this.lesson < 0)
          history.replaceState(null, "", "/n" + (5 - this.level));
      } else this.page = 0;
    }
    window.scrollTo(0, 0);
  }
  go(p: number, i = -1) {
    this.page = p;
    this.lesson = p === 0 && this.ready ? i : -1;
    this.answer = "";
    this.confirm = false;
    this.sync();
    window.scrollTo(0, 0);
  }
  select(i: number) {
    this.level = i;
    this.save();
    this.go(this.page < 3 ? this.page : 0);
  }
  finish() {
    if (!this.has(this.lesson)) this.done.push(this.key(this.lesson));
    this.save();
    if (this.next < 0) this.go(0);
    else this.go(0, this.next);
  }
  clear() {
    try {
      localStorage.removeItem("michi1");
      location.reload();
    } catch {
      this.saved = false;
    }
  }
  get mail() {
    return (
      "mailto:jaisviashplani1309@gmail.com" +
      "?subject=" +
      encodeURIComponent("Devil Fruit Academy — a question or request for guidance")
    );
  }
  lessonText(text: string) {
    return withRomaji(text);
  }
  get exampleSound() {
    return exampleRomaji(this.item.example);
  }
}
bootstrapApplication(App);
