import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Kidzee Jankipuram | Preschool & Daycare',
    data: { description: 'A joyful preschool in Jankipuram Lucknow, with daycare, Playgroup, Nursery and Kindergarten. Explore programmes and book a school visit.' },
    loadComponent: () => import('./pages/home/home').then((page) => page.HomePageComponent),
  },
  {
    path: 'about',
    title: 'About Us | Kidzee Jankipuram',
    data: { description: 'Learn about the caring, child-first approach at Kidzee Jankipuram, a preschool and daycare in Lucknow.' },
    loadComponent: () => import('./pages/about/about').then((page) => page.AboutPageComponent),
  },
  {
    path: 'programmes',
    title: 'Programmes | Kidzee Jankipuram',
    data: { description: 'Explore Playgroup, Nursery, Kindergarten and Daycare programmes at Kidzee Jankipuram in Lucknow.' },
    loadComponent: () => import('./pages/programmes/programmes').then((page) => page.ProgrammesPageComponent),
  },
  {
    path: 'why-kidzee',
    title: 'Why Kidzee? | The Kidzee Journey',
    data: { description: 'Discover Kidzee’s safety promise and Pentemind learning approach at our preschool in Jankipuram, Lucknow.' },
    loadComponent: () => import('./pages/why-kidzee/why-kidzee').then((page) => page.WhyKidzeePageComponent),
  },
  {
    path: 'admissions',
    title: 'Admissions | Kidzee Jankipuram',
    data: { description: 'Discover admission steps for preschool and daycare at Kidzee Jankipuram, including visits and programme options.' },
    loadComponent: () => import('./pages/admissions/admissions').then((page) => page.AdmissionsPageComponent),
  },
  {
    path: 'gallery',
    title: 'Gallery | Kidzee Jankipuram',
    data: { description: 'Browse sample photos of preschool activities, campus moments and celebrations at Kidzee Jankipuram.' },
    loadComponent: () => import('./pages/gallery/gallery').then((page) => page.GalleryPageComponent),
  },
  {
    path: 'contact',
    title: 'Contact Us | Kidzee Jankipuram',
    data: { description: 'Find Kidzee Jankipuram in Sector G, Lucknow, and contact us to arrange a school visit.' },
    loadComponent: () => import('./pages/contact/contact').then((page) => page.ContactPageComponent),
  },
  {
    path: '**',
    title: 'Page not found | Kidzee Jankipuram',
    data: { description: 'The page you are looking for could not be found.' },
    loadComponent: () => import('./pages/not-found/not-found').then((page) => page.NotFoundPageComponent),
  },
];
