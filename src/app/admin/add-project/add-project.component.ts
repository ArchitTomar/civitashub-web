import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../api.service';

@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html'
})
export class AddProjectComponent {

  form = this.fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required]
  });

  file!: File;

  constructor(private fb: FormBuilder, private api: ApiService) {}

  onFileChange(event: any) {
    this.file = event.target.files[0];
  }

  submit() {
    if (this.form.invalid || !this.file) return;

    const fd = new FormData();
    fd.append('name', this.form.value.name!);
    fd.append('description', this.form.value.description!);
    fd.append('image', this.file);

    this.api.addProject(fd).subscribe(() => {
      alert('Project Uploaded ✅');
      this.form.reset();
    });
  }
}
