<template>
  <div class="min-h-screen">
    <!-- Navbar -->
    <nav class="navbar bg-base-100 shadow-lg fixed top-0 z-50">
      <div class="container mx-auto">
        <div class="flex-1">
          <a class="btn btn-ghost text-xl font-bold gradient-text">Dev Action</a>
        </div>
        <div class="flex-none">
          <ul class="menu menu-horizontal px-1">
            <li><a href="#home">Início</a></li>
            <li><a href="#services">Serviços</a></li>
            <li><a href="#about">Sobre</a></li>
            <li><a href="#portfolio">Portfólio</a></li>
            <li><a href="#contact">Contato</a></li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="hero min-h-screen gradient-bg pt-16">
      <div class="hero-content text-center text-white">
        <div class="max-w-4xl">
          <h1 class="text-6xl font-bold mb-6 animate-fade-in">
            Transforme suas ideias em realidade digital
          </h1>
          <p class="text-xl mb-8 opacity-90">
            Somos a Dev Action, uma agência especializada em criar soluções tecnológicas inovadoras
            que impulsionam seu negócio para o futuro.
          </p>
          <div class="flex gap-4 justify-center">
            <a href="#contact" class="btn btn-lg bg-white text-primary hover:bg-gray-100">
              Começar Projeto
            </a>
            <a href="#portfolio" class="btn btn-lg btn-outline text-white border-white hover:bg-white hover:text-primary">
              Ver Portfólio
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="py-20 bg-base-100">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-5xl font-bold mb-4">
            <span class="gradient-text">Nossos Serviços</span>
          </h2>
          <p class="text-xl text-gray-600">Soluções completas para o seu negócio digital</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            v-for="service in services"
            :key="service.title"
            :title="service.title"
            :description="service.description"
            :icon="service.icon"
            :color="service.color"
          />
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-5xl font-bold mb-6">
              <span class="gradient-text">Sobre a Dev Action</span>
            </h2>
            <p class="text-lg text-gray-700 mb-4">
              Somos uma agência de desenvolvimento web e mobile com foco em entregar soluções
              de alta qualidade que superam as expectativas dos nossos clientes.
            </p>
            <p class="text-lg text-gray-700 mb-6">
              Nossa equipe de desenvolvedores experientes utiliza as tecnologias mais modernas
              do mercado para criar aplicações robustas, escaláveis e com design excepcional.
            </p>
            <div class="grid grid-cols-3 gap-4 text-center">
              <div class="stat bg-white rounded-lg shadow-md">
                <div class="stat-value text-primary">100+</div>
                <div class="stat-title">Projetos</div>
              </div>
              <div class="stat bg-white rounded-lg shadow-md">
                <div class="stat-value text-secondary">50+</div>
                <div class="stat-title">Clientes</div>
              </div>
              <div class="stat bg-white rounded-lg shadow-md">
                <div class="stat-value text-accent">5+</div>
                <div class="stat-title">Anos</div>
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-blue-500 via-purple-500 to-green-500 rounded-3xl opacity-20 absolute inset-0 blur-3xl"></div>
            <div class="relative bg-white p-8 rounded-2xl shadow-2xl">
              <h3 class="text-2xl font-bold mb-4">Tecnologias que dominamos</h3>
              <div class="flex flex-wrap gap-3">
                <span v-for="tech in technologies" :key="tech" class="badge badge-lg badge-primary">
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Portfolio Section -->
    <section id="portfolio" class="py-20 bg-base-100">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-5xl font-bold mb-4">
            <span class="gradient-text">Portfólio</span>
          </h2>
          <p class="text-xl text-gray-600">Alguns dos nossos projetos recentes</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <PortfolioCard
            v-for="project in portfolio"
            :key="project.title"
            :title="project.title"
            :description="project.description"
            :tags="project.tags"
          />
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-20 gradient-bg">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center text-white">
          <h2 class="text-5xl font-bold mb-6">Entre em Contato</h2>
          <p class="text-xl mb-12 opacity-90">
            Pronto para transformar sua ideia em realidade? Vamos conversar!
          </p>

          <div class="card bg-white text-gray-800 shadow-2xl">
            <div class="card-body">
              <form @submit.prevent="handleSubmit" class="space-y-6">
                <div class="form-control">
                  <input
                    type="text"
                    v-model="form.name"
                    placeholder="Seu Nome"
                    class="input input-bordered w-full"
                    required
                  />
                </div>
                <div class="form-control">
                  <input
                    type="email"
                    v-model="form.email"
                    placeholder="Seu Email"
                    class="input input-bordered w-full"
                    required
                  />
                </div>
                <div class="form-control">
                  <textarea
                    v-model="form.message"
                    placeholder="Sua Mensagem"
                    class="textarea textarea-bordered h-32"
                    required
                  ></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-lg w-full">
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-white">
            <div class="flex flex-col items-center">
              <div class="text-4xl mb-2">📧</div>
              <h3 class="font-bold mb-1">Email</h3>
              <p>contato@devaction.com</p>
            </div>
            <div class="flex flex-col items-center">
              <div class="text-4xl mb-2">📱</div>
              <h3 class="font-bold mb-1">Telefone</h3>
              <p>+55 (11) 9999-9999</p>
            </div>
            <div class="flex flex-col items-center">
              <div class="text-4xl mb-2">📍</div>
              <h3 class="font-bold mb-1">Localização</h3>
              <p>São Paulo, Brasil</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer footer-center p-10 bg-base-200 text-base-content">
      <div>
        <p class="font-bold text-2xl gradient-text">Dev Action</p>
        <p>Transformando ideias em soluções digitais desde 2019</p>
      </div>
      <div>
        <div class="grid grid-flow-col gap-4">
          <a href="#" class="link link-hover">Facebook</a>
          <a href="#" class="link link-hover">Instagram</a>
          <a href="#" class="link link-hover">LinkedIn</a>
          <a href="#" class="link link-hover">GitHub</a>
        </div>
      </div>
      <div>
        <p>Copyright © 2024 - Dev Action - Todos os direitos reservados</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import ServiceCard from './components/ServiceCard.vue'
import PortfolioCard from './components/PortfolioCard.vue'

interface Service {
  title: string
  description: string
  icon: string
  color: string
}

interface Project {
  title: string
  description: string
  tags: string[]
}

interface ContactForm {
  name: string
  email: string
  message: string
}

const form = reactive<ContactForm>({
  name: '',
  email: '',
  message: ''
})

const services: Service[] = [
  {
    title: 'Desenvolvimento Web',
    description: 'Criamos sites e aplicações web modernas, responsivas e otimizadas para SEO.',
    icon: '🌐',
    color: 'primary'
  },
  {
    title: 'Aplicativos Mobile',
    description: 'Desenvolvemos apps nativos e híbridos para iOS e Android.',
    icon: '📱',
    color: 'secondary'
  },
  {
    title: 'E-commerce',
    description: 'Lojas virtuais completas com integração de pagamentos e gestão de estoque.',
    icon: '🛒',
    color: 'accent'
  },
  {
    title: 'UI/UX Design',
    description: 'Design de interfaces intuitivas e experiências de usuário memoráveis.',
    icon: '🎨',
    color: 'primary'
  },
  {
    title: 'Consultoria Tech',
    description: 'Assessoria técnica para escolha das melhores tecnologias para seu projeto.',
    icon: '💡',
    color: 'secondary'
  },
  {
    title: 'Manutenção',
    description: 'Suporte contínuo e manutenção preventiva para suas aplicações.',
    icon: '🔧',
    color: 'accent'
  }
]

const portfolio: Project[] = [
  {
    title: 'E-commerce Fashion',
    description: 'Loja virtual completa com mais de 10.000 produtos e integração com marketplace.',
    tags: ['Vue.js', 'Node.js', 'MongoDB']
  },
  {
    title: 'App Delivery',
    description: 'Aplicativo de delivery com rastreamento em tempo real e múltiplas formas de pagamento.',
    tags: ['React Native', 'Firebase', 'Stripe']
  },
  {
    title: 'Dashboard Analytics',
    description: 'Painel de análise de dados com visualizações interativas e relatórios customizados.',
    tags: ['React', 'TypeScript', 'Chart.js']
  },
  {
    title: 'Portal Educacional',
    description: 'Plataforma de ensino online com videoaulas, exercícios e gamificação.',
    tags: ['Vue.js', 'Laravel', 'MySQL']
  },
  {
    title: 'App Fitness',
    description: 'Aplicativo de treinos personalizados com acompanhamento nutricional.',
    tags: ['Flutter', 'Node.js', 'PostgreSQL']
  },
  {
    title: 'Sistema ERP',
    description: 'Sistema de gestão empresarial completo para pequenas e médias empresas.',
    tags: ['Angular', 'NestJS', 'PostgreSQL']
  }
]

const technologies = [
  'Vue.js', 'React', 'Angular', 'TypeScript', 'Node.js', 'Python',
  'PHP', 'Laravel', 'Docker', 'AWS', 'Firebase', 'MongoDB'
]

const handleSubmit = () => {
  alert(`Obrigado pelo contato, ${form.name}! Entraremos em contato em breve.`)
  form.name = ''
  form.email = ''
  form.message = ''
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 1s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

html {
  scroll-behavior: smooth;
}
</style>
