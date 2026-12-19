import {StudyNotes} from './study-notes';
import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { courses } from "./data";
import { StudyQuestion } from "./question";
import { Practice } from "./practice";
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
  nav = ["Study path", "Tests", "Notebook", "Contact us"];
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
  constructor() {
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
      if (!this.available.has(this.level)) this.level = 0;
    } catch {
      this.saved = false;
    }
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
  go(p: number, i = -1) {
    this.page = p;
    this.lesson = i;
    this.answer = "";
    this.confirm = false;

    window.scrollTo(0, 0);
  }
  select(i: number) {
    if (!this.available.has(i)) return;
    this.level = i;
    this.save();
    this.go(this.page);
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
  email = "";
  message = "";
  get mail() {
    return (
      "mailto:" +
      this.email +
      "?subject=JLPT%20feedback&body=" +
      encodeURIComponent(this.message)
    );
  }
}
bootstrapApplication(App);
