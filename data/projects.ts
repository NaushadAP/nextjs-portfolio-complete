export type Project = {
  id: string
  title: string
  year: string
  tech: string[]
  description: string
  repo?: string
  link?: string
}
export const projects: Project[] = [
  { id:'telecom-billing', title:'Telecom Billing Platform', year:'2024', tech:['Node','React','MongoDB','WSO2'], description:'High-throughput billing engine with WSO2 API gateway.' },
  { id:'ecom-laravel', title:'E-commerce Platform (Laravel)', year:'2023', tech:['Laravel','MySQL','Redis'], description:'Multi-tenant e-commerce with background jobs.' },
  { id:'admin-portal', title:'Admin Portal (MERN)', year:'2022', tech:['React','Node','Express','MongoDB'], description:'Admin dashboard with real-time metrics.' }
]
