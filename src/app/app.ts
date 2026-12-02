import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Tab, Tabs, TabList, TabPanel, TabContent} from '@angular/aria/tabs';
import { form, FormField } from '@angular/forms/signals';

interface LoginData {
  email: string;
  password: string;
}

const loginModel = signal<LoginData>({
  email: '',
  password: '',
});

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TabList, Tab, Tabs, TabPanel, TabContent, FormField],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angilar21');

  loginForm = form(loginModel);
}
