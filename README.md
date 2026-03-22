# 🚀 DevOps Portfolio — Cloudflare Deployed

[![Cloudflare](https://img.shields.io/badge/Deployed%20on-Cloudflare-F38020?logo=cloudflare&logoColor=white)]()
[![Node](https://img.shields.io/badge/Node.js-22.x-green?logo=node.js)]()
[![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?logo=vite)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)]()
[![License](https://img.shields.io/badge/License-MIT-yellow)]()

A **modern DevOps-focused portfolio** showcasing real-world deployment, cloud infrastructure, and production-ready engineering practices.  
Built with performance, scalability, and clean architecture in mind.

---

## 🌐 Live Demo

**Live Website:**  
https://mohitjani.pages.dev

Experience:

- ⚡ Fast global delivery via Cloudflare Edge  
- 📱 Fully responsive design  
- 📬 Working contact form  
- 🛠 Production-ready configuration  

---

# ✨ Highlights

- 🚀 Deployed on Cloudflare Pages (Edge Network)
- 🔐 Secure environment variable handling
- ⚡ Lightning-fast performance with Vite
- 🧩 Modular and scalable architecture
- 📬 Email integration via EmailJS
- 🧪 Production-grade build pipeline
- 🧹 Clean dependency management
- 📦 Optimized bundle output

---

# 🧰 Tech Stack

## Frontend

- React  
- TypeScript  
- Vite  
- Tailwind CSS  
- TanStack Router  

## Cloud & DevOps

- Cloudflare Pages  
- Cloudflare Functions  
- GitHub  
- npm  

## Integrations

- EmailJS  

---

# 📦 Installation

Clone the repository:

```bash
git clone https://github.com/mohitjani14/devops-portfolio.git
cd devops-portfolio
```

Install dependencies:

```bash
npm install
```

---

# ⚙️ Environment Setup

Create your environment file:

```bash
cp .env.example .env
```

Update the values inside:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Important:

- Never commit `.env`  
- Always use `.env.example` for reference  

---

# 🏃 Run Locally

Start development server:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

# 📁 Project Structure

```text
my-portfolio/
│
├── functions/          # Cloudflare serverless functions
├── public/             # Static assets
├── src/
│   ├── components/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── types/
│
├── .env.example
├── package.json
├── tsconfig.json
├── vite.config.ts
└── wrangler.toml
```

---

# ☁️ Deployment

This project is deployed using **Cloudflare Pages**.

Build output directory:

```text
dist/client
```

Deployment happens automatically on:

```text
git push
```

Manual deployment:

```bash
npx wrangler deploy
```

---

# ⚡ Performance

Optimized for:

- Edge delivery  
- Low latency  
- Fast builds  
- Minimal bundle size  
- Efficient caching  

---

# 🔐 Security Practices

- Environment variables are not committed  
- Secrets stored securely  
- Public-safe `.env.example` provided  
- Production-ready configuration  

---

# 🧪 DevOps Features Demonstrated

This portfolio showcases:

- CI/CD-ready workflow  
- Cloud deployment  
- Build optimization  
- Dependency cleanup  
- Secure configuration management  
- Production debugging readiness  

---

# 📊 Future Improvements

- Monitoring and logging  
- Automated testing  
- CI/CD pipeline  
- Performance metrics  
- Infrastructure as Code  

---

# 🤝 Contributing

Contributions are welcome.

Steps:

1. Fork the repository  
2. Create a feature branch  
3. Commit changes  
4. Open a pull request  

---

# 📄 License

MIT License  

---

# 👨‍💻 Author

**Mohit Jani**  

DevOps Engineer  
Cloud | CI/CD | Automation | Infrastructure  

GitHub:  
https://github.com/mohitjani14  

---

⭐ If you found this project useful, consider giving it a star.
