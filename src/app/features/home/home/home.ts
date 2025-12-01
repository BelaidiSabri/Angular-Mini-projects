import { Component } from '@angular/core';
import { ProjectCard } from "../components/project-card/project-card";
@Component({
  selector: 'app-home',
  imports: [ProjectCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent{
  projects=[
    {
      title:"to do",
      url:"/todo"
    },
    {
      title:"weather app",
      url:"/weather-app"
    }
  ]
}
