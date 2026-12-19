import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Question, mix } from "./tests";
@Component({
  selector: "study-question",
  template: ` <h3>{{ question.q }}</h3>
    <div class="controls">
      <button (click)="visible = !visible">
        {{ visible ? "Hide" : "Show" }} options
      </button>
      <button (click)="hint = !hint">{{ hint ? "Hide" : "Show" }} hint</button>
    </div>
    @if (hint) {
      <blockquote>{{ question.hint }}</blockquote>
    }
    @if (visible) {
      @for (a of choices; track a; let i = $index) {
        <button
          class="option"
          [disabled]="locked && !!answer"
          [class.correct]="
            answer && a === question.right && (locked || answer === a)
          "
          [class.wrong]="answer === a && a !== question.right"
          (click)="answer = a; pick.emit(a)"
        >
          {{ "ABCD"[i] }}　{{ a }}
        </button>
      }
    }
    @if (answer) {
      <p role="status">
        {{
          answer === question.right
            ? "Correct!"
            : locked
              ? "Correct answer · " + question.right
              : "Try again or open the hint."
        }}
      </p>
    }`,
})
export class StudyQuestion {
  @Input({ required: true }) question!: Question;
  @Input() locked = false;
  @Output() pick = new EventEmitter<string>();
  visible = true;
  hint = false;
  answer = "";
  choices: string[] = [];
  ngOnChanges() {
    this.visible = true;
    this.hint = false;
    this.answer = "";
    this.choices = mix(this.question.answers);
  }
}
