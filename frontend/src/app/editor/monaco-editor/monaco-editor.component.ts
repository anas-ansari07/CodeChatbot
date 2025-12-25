import { Component,ElementRef,Input,AfterViewInit,ViewChild,Output,EventEmitter } from '@angular/core';

declare const monaco: any;

@Component({
  selector: 'app-monaco-editor',
  standalone: true,
  imports: [],
  templateUrl: './monaco-editor.component.html',
  styleUrl: './monaco-editor.component.css'
})
export class MonacoEditorComponent implements AfterViewInit {

  @Input() code: string = '';
  @Input() language: string = 'html';

  @Output() codeChange = new EventEmitter<string>();

  @ViewChild('editorContainer') editorContainer!: ElementRef;

  editor: any;

  ngAfterViewInit() {
    (window as any).require.config({ paths: { 'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs' }});

    (window as any).require(['vs/editor/editor.main'], () => {
      this.editor = monaco.editor.create(this.editorContainer.nativeElement, {
        value: this.code,
        language: this.language,
        theme: 'vs-dark',
        automaticLayout: true
      });

      // Automatically update code changes

       this.editor.onDidChangeModelContent(() => {
        this.codeChange.emit(this.editor.getValue());
      });
    });
  }

  setValue(value: string) {
    this.editor?.setValue(value);
  }

  getValue() {
    return this.editor.getValue();
  }

   ngOnChanges() {
    if (this.editor && this.code !== this.editor.getValue()) {
      this.editor.setValue(this.code);
    }
  }

}
