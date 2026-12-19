import {StudyNotes} from './study-notes';
import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Question, Test, mix, tests } from "./tests";
import { StudyQuestion } from "./question";
@Component({
  selector: "practice-tests",
  imports: [StudyNotes,StudyQuestion],
  templateUrl: "practice.html",
})
export class Practice {
  @Input() level = 0;
  @Input() history: Record<string, string[]> = {};
  @Output() saved = new EventEmitter<void>();
  tests = tests;
  filter = "All";
  test?: Test;
  questions: Question[] = [];
  responses: string[] = [];
  index = 0;
  retry = false;
  ngOnChanges() {
    this.close();
    this.filter = "All";
  }
  close() {
    this.test = undefined;
    window.scrollTo(0, 0);
  }
  start(t: Test, missed?: Question[]) {
    this.test = t;
    this.retry = !!missed;
    this.questions = mix(missed || t.questions);
    this.responses = [];
    this.index = 0;
    window.scrollTo(0, 0);
  }
  get errors() {
    return this.questions.filter((q, i) => this.responses[i] !== q.right);
  }
  advance(t: Test) {
    this.index++;
    if (this.index === this.questions.length && !this.retry) {
      const scores = (this.history[t.id] ??= []);
      scores.unshift(this.index - this.errors.length + "/" + this.index);
      this.history[t.id] = scores.slice(0, 5);
      this.saved.emit();
    }
    window.scrollTo(0, 0);
  }
}
