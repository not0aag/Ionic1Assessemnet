import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Note } from '../../../core/models/app.models';

@Component({
  selector: 'app-note-editor',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './note-editor.component.html',
  styleUrls: ['./note-editor.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoteEditorComponent {
  @Input() notes: Note[] = [];
  @Input() heading = 'Notes';
  @Output() save = new EventEmitter<{ title: string; body: string }>();
  @Output() remove = new EventEmitter<string>();

  title = '';
  body = '';

  trackNote(_index: number, note: Note): string {
    return note.id;
  }

  submit(): void {
    if (!this.body.trim()) {
      return;
    }

    this.save.emit({
      title: this.title.trim() || 'Note',
      body: this.body.trim(),
    });
    this.title = '';
    this.body = '';
  }
}
