import { Component, Input, Output, EventEmitter } from "@angular/core";
import { Question, mix } from "./tests";
import { romajiFor, romajiLine, withRomaji } from "./romaji";
@Component({
  selector: "study-question",
  template: ` <h3>{{ question.q }}</h3>
    @if (romaji && qRomaji) {
      <p class="romaji">{{ qRomaji }}</p>
    }
    <div class="controls">
      <button (click)="visible = !visible">
        {{ visible ? "Hide" : "Show" }} options
      </button>
      <button (click)="hint = !hint">{{ hint ? "Hide" : "Show" }} hint</button>
    </div>
    @if (hint) {
      <blockquote>{{ romaji ? hintText : question.hint }}</blockquote>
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
          @if (romaji && answerRomaji(a)) {
            <small class="romaji">{{ answerRomaji(a) }}</small>
          }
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
  @Input() romaji = false;
  @Output() pick = new EventEmitter<string>();
  visible = true;
  hint = false;
  answer = "";
  choices: string[] = [];
  get qRomaji() {
    return romajiLine(this.question.q);
  }
  get hintText() {
    return withRomaji(this.question.hint);
  }
  answerRomaji(answer: string) {
    return romajiFor(answer) || romajiLine(answer);
  }
  ngOnChanges() {
    this.visible = true;
    this.hint = false;
    this.answer = "";
    this.choices = mix(this.question.answers);
  }
}
