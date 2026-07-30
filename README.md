# Digital 3.4 Technologies

A modern business automation and AI solutions platform built with React, Vite, and Supabase.

## Features

- **Client Portal**: Secure authentication and dashboard for clients
- **Admin Dashboard**: Complete management system for orders, projects, messages, products, and site settings
- **Dynamic Services & Packages**: Customizable service offerings with custom requests
- **Products Showcase**: Product catalog with images and demo links
- **Contact Management**: Built-in contact form with message tracking
- **Social Media Integration**: Dynamic social media icons throughout the site

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Styling**: CSS-in-JS with inline styles

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/griffinbenson53-sys/Digital3.4.git
cd Digital3.4/digital34
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `digital34` folder:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the SQL scripts in your Supabase SQL Editor (in order):
   - `supabase/schema.sql`
   - `supabase/admin_setup.sql`
   - `supabase/site_settings.sql`
   - `supabase/update_products_table.sql`

5. Add your first admin user:
   - Update `supabase/add_admin.sql` with your user ID
   - Run it in Supabase SQL Editor

6. Start the development server:
```bash
npm run dev
```

## Project Structure

```
digital34/
├── src/
│   ├── components/       # Reusable React components
│   ├── pages/           # Page components
│   ├── context/         # React Context providers
│   ├── lib/             # Utility libraries (Supabase client)
│   └── assets/          # Images and static assets
├── supabase/            # Database schemas and migrations
└── public/              # Public static files
```

## Key Features

### Admin Dashboard
- **Orders Management**: Accept/reject client orders and convert to projects
- **Projects Tracking**: Update project status and progress
- **Messages**: View and manage contact form submissions
- **Products CRUD**: Add, edit, delete products with images and demo links
- **Site Settings**: Manage contact info and social media links

### Client Dashboard
- **Order History**: View all submitted orders and their status
- **Active Projects**: Track project progress in real-time
- **Profile Management**: Update contact information

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## Database Setup

The application uses Supabase PostgreSQL with Row Level Security (RLS). Key tables:

- `services` - Service offerings
- `packages` - Service packages
- `orders` - Client orders
- `projects` - Active client projects
- `contact_messages` - Contact form submissions
- `products` - Product catalog
- `site_settings` - Site configuration
- `admin_users` - Admin user whitelist

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Set the root directory to `digital34`
4. Add environment variables
5. Deploy

### Other Platforms

Make sure to:
- Set build command: `npm run build`
- Set output directory: `dist`
- Add environment variables

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Support

For support, email info@digital34.com or open an issue in the repository.

---

Built with ❤️ by Digital 3.4 Technologies
