import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GeneratorService } from './services/generator.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MonacoEditorComponent } from './editor/monaco-editor/monaco-editor.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule, HttpClientModule,MonacoEditorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AI HTML CSS Generator';
  prompt = '';
  generatedHTML: string | null = null;
  isLoading = false;
  safeSrcDoc: SafeHtml | null = null;
   htmlCode = '';
   originalCode = '';
   isLivePreview = false;


  constructor(
    private _service: GeneratorService,
    private sanitizer: DomSanitizer
  ) {}

  generate() {
    if (!this.prompt.trim()) return;

    this.isLoading = true;

    this._service.generate(this.prompt).subscribe({
      next: (res) => {
        console.log("API Response:", res);             
        console.log("Generated HTML Output:", res.code); 

        this.originalCode = res.code;
        this.htmlCode = res.code; 
        this.safeSrcDoc = this.sanitizer.bypassSecurityTrustHtml(
          this.htmlCode || ''
        );

        this.isLoading = false;
      },
      error: (err) => {
        console.error("API Error:", err); 
        this.isLoading = false;
        alert('Generation failed');
      }
    });
  }

   updatePreview() {
  this.safeSrcDoc =
    this.sanitizer.bypassSecurityTrustHtml(this.htmlCode);
}

  onCodeChange(updatedCode: string) {
  this.htmlCode = updatedCode;

  if(this.isLivePreview) {
    this.safeSrcDoc = this.sanitizer.bypassSecurityTrustHtml(this.htmlCode);
  }
}

   /** 📋 Copy HTML */
  copyCode() {
    navigator.clipboard.writeText(this.htmlCode);
    alert('HTML copied to clipboard');
  }

  /** ⬇ Download HTML */
  downloadHTML() {
    const blob = new Blob([this.htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    a.click();

    URL.revokeObjectURL(url);
  }

  toggleLivePreview() {
  this.isLivePreview = !this.isLivePreview;

  if (this.isLivePreview) {
    // Sync immediately when turned ON
    this.safeSrcDoc =
      this.sanitizer.bypassSecurityTrustHtml(this.htmlCode);
  }
}

resetPreview() {
  this.safeSrcDoc =
    this.sanitizer.bypassSecurityTrustHtml(this.originalCode);
}

resetEditor() {
  this.htmlCode = this.originalCode;
  this.safeSrcDoc =
    this.sanitizer.bypassSecurityTrustHtml(this.originalCode);
}


}
