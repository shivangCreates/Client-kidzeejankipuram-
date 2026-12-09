import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Kidzee Preschool & Daycare | Sector G, Jankipuram, Lucknow',
    data: { description: 'Looking for a preschool or daycare in Sector G, Jankipuram, Lucknow? Explore Playgroup, Nursery and Kindergarten at Kidzee Jankipuram.' },
    loadComponent: () => import('./pages/home/home').then((page) => page.HomePageComponent),
  },
  {
    path: 'about',
    title: 'About Kidzee | Preschool in Jankipuram, Lucknow',
    data: { description: 'Learn about Kidzee Jankipuram’s caring preschool approach in Sector G, Jankipuram, Lucknow, and meet the team supporting young learners.' },
    loadComponent: () => import('./pages/about/about').then((page) => page.AboutPageComponent),
  },
  {
    path: 'programmes',
    title: 'Preschool & Daycare Programmes | Kidzee Jankipuram',
    data: { description: 'Explore Playgroup, Nursery, Kindergarten and daycare at Kidzee Jankipuram, serving families in Sector G, Jankipuram, Lucknow.' },
    loadComponent: () => import('./pages/programmes/programmes').then((page) => page.ProgrammesPageComponent),
  },
  {
    path: 'why-kidzee',
    title: 'Why Choose Kidzee? | Jankipuram Preschool',
    data: { description: 'Discover Kidzee’s safety promise and Pentemind learning approach at our preschool in Sector G, Jankipuram, Lucknow.' },
    loadComponent: () => import('./pages/why-kidzee/why-kidzee').then((page) => page.WhyKidzeePageComponent),
  },
  {
    path: 'admissions',
    title: 'Preschool Admissions | Kidzee Jankipuram, Lucknow',
    data: { description: 'Explore preschool and daycare admissions for Playgroup, Nursery and Kindergarten at Kidzee in Sector G, Jankipuram, Lucknow.' },
    loadComponent: () => import('./pages/admissions/admissions').then((page) => page.AdmissionsPageComponent),
  },
  {
    path: 'gallery',
    title: 'Preschool Gallery | Kidzee Jankipuram, Lucknow',
    data: { description: 'See classroom activities and celebrations at Kidzee Jankipuram, a preschool and daycare serving Sector G and Lucknow families.' },
    loadComponent: () => import('./pages/gallery/gallery').then((page) => page.GalleryPageComponent),
  },
  {
    path: 'contact',
    title: 'Contact Kidzee | Sector G, Jankipuram, Lucknow',
    data: { description: 'Contact Kidzee Jankipuram preschool at Sector G, Lucknow. Call 8604632318, email kidzee3972@kidzee.com or view directions.' },
    loadComponent: () => import('./pages/contact/contact').then((page) => page.ContactPageComponent),
  },
  {
    path: '**',
    title: 'Page not found | Kidzee Jankipuram',
    data: { description: 'The page you are looking for could not be found.' },
    loadComponent: () => import('./pages/not-found/not-found').then((page) => page.NotFoundPageComponent),
  },
];
