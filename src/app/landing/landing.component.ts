import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html'
})
export class LandingComponent implements OnInit {

  projects: any[] = [];
  clients: any[] = [];

  // ✅ CONTACT FORM
  contactForm = this.fb.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', Validators.required],
    city: ['', Validators.required]
  });

  // ✅ NEWSLETTER FORM
  newsletterForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]]
  });

  constructor(
    private api: ApiService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {

    // ✅ LOAD PROJECTS
    this.api.getProjects().subscribe((res: any[]) => {
      this.projects = res;
    });

    // ✅ LOAD CLIENTS
    this.api.getClients().subscribe((res: any[]) => {
      this.clients = res;
    });
  }

  // ✅ CONTACT SUBMIT
  submitContact() {
    if (this.contactForm.invalid) {
      alert('Please fill all contact fields');
      return;
    }

    this.api.submitContact(this.contactForm.value).subscribe({
      next: () => {
        alert('✅ Contact submitted successfully');
        this.contactForm.reset();
      },
      error: () => {
        alert('❌ Failed to submit contact');
      }
    });
  }

  // ✅ NEWSLETTER SUBMIT
  subscribe() {
    if (this.newsletterForm.invalid) {
      alert('Please enter a valid email');
      return;
    }

    this.api.subscribeNewsletter(this.newsletterForm.value).subscribe({
      next: () => {
        alert('✅ Subscribed successfully');
        this.newsletterForm.reset();
      },
      error: () => {
        alert('❌ Subscription failed');
      }
    });
  }
}
