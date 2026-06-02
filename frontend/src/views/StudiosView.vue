<template>
  <div class="studio-container">
    <!-- Hero Section -->
    <section class="hero-section position-relative">
      <div class="hero-bg"></div>
      <div class="hero-overlay"></div>
      <v-container fluid class="h-100 d-flex align-center position-relative z-index-1 pb-16 px-md-12">
        <div class="hero-content mt-16 pt-12">
          <div class="text-caption font-weight-bold text-grey-lighten-1 letter-spacing-2 mb-2 text-uppercase">
            LEGENDARY ANIMATION HOUSE
          </div>
          <h1 class="text-h2 font-weight-black mb-4 text-white letter-spacing-1">STUDIO GHIBLI</h1>
          <p class="text-body-1 mb-8 max-w-600 text-grey-lighten-2 line-height-1-8">
            Masters of hand-drawn animation, Studio Ghibli creates immersive worlds where the mundane meets the magical. With a legacy spanning decades, they remain the gold standard of cinematic storytelling and visual poetry.
          </p>
          <div class="d-flex" style="gap: 16px;">
            <v-btn color="#ff1a4a" height="48" class="px-8 rounded-sm text-capitalize font-weight-bold text-white" elevation="0">
              <v-icon left class="mr-2">mdi-play</v-icon>
              Explore Works
            </v-btn>
            <v-btn variant="outlined" color="white" height="48" class="px-8 rounded-sm text-capitalize font-weight-bold border-grey" elevation="0">
              Follow Studio
            </v-btn>
          </div>
        </div>
      </v-container>
    </section>

    <v-container fluid class="py-12 position-relative z-index-2 px-md-12" style="margin-top: -80px;">
      <!-- Stats Section -->
      <v-card color="#1a1a1a" elevation="0" class="rounded-lg border-grey mb-16 px-10 py-8">
        <v-row class="text-center">
          <v-col cols="4" class="border-r">
            <div class="text-h3 font-weight-black text-pink-accent mb-1">24</div>
            <div class="text-caption font-weight-bold text-grey-lighten-1 text-uppercase letter-spacing-1">Iconic Films</div>
          </v-col>
          <v-col cols="4" class="border-r">
            <div class="text-h3 font-weight-black text-cyan mb-1">6</div>
            <div class="text-caption font-weight-bold text-grey-lighten-1 text-uppercase letter-spacing-1">Academy Awards</div>
          </v-col>
          <v-col cols="4">
            <div class="text-h3 font-weight-black text-white mb-1">1985</div>
            <div class="text-caption font-weight-bold text-grey-lighten-1 text-uppercase letter-spacing-1">Year Established</div>
          </v-col>
        </v-row>
      </v-card>

      <!-- Featured Masterpieces -->
      <section class="mb-16">
        <div class="d-flex align-end justify-space-between mb-8">
          <div>
            <h2 class="text-h4 font-weight-bold text-white mb-1">Featured Masterpieces</h2>
            <div class="text-body-2 text-grey-lighten-1">The definitive collection of timeless hand-drawn wonders.</div>
          </div>
          <v-btn variant="text" color="white" class="text-capitalize text-body-2 p-0">View All Films <v-icon right>mdi-arrow-right</v-icon></v-btn>
        </div>
        
        <v-row>
          <v-col cols="12" md="4" v-for="(film, i) in masterpieces" :key="i">
            <v-card color="transparent" elevation="0" class="masterpiece-card position-relative rounded-lg overflow-hidden border-grey">
              <v-img :src="film.img" height="400" cover class="card-img"></v-img>
              <div class="card-overlay p-6 d-flex flex-column justify-end">
                <div>
                  <v-chip size="small" color="rgba(0,0,0,0.6)" class="text-cyan font-weight-bold mb-3 border-grey"><v-icon size="14" class="mr-1">mdi-star</v-icon> {{ film.rating }}</v-chip>
                  <h3 class="text-h5 font-weight-bold text-white mb-1">{{ film.title }}</h3>
                  <div class="text-caption text-grey-lighten-2">{{ film.year }} • {{ film.genre }}</div>
                </div>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </section>

      <!-- The Golden Era & Legacy -->
      <section class="mb-16">
        <h2 class="text-h4 font-weight-bold text-white mb-8">The Golden Era & Legacy</h2>
        <v-row>
          <v-col cols="12" md="6" v-for="(founder, i) in founders" :key="i">
            <v-card color="#151515" elevation="0" class="border-grey rounded-lg p-6 d-flex align-center gap-6" style="padding: 24px;">
              <v-avatar size="100" class="border-grey flex-grow-0">
                <v-img :src="founder.img" cover></v-img>
              </v-avatar>
              <div>
                <h3 class="text-h5 font-weight-bold text-white">{{ founder.name }}</h3>
                <div class="text-caption font-weight-bold text-pink-accent text-uppercase letter-spacing-1 mb-3">{{ founder.title }}</div>
                <p class="text-body-2 text-grey-lighten-1 line-height-1-8 m-0">{{ founder.desc }}</p>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </section>

      <!-- Timeline -->
      <section class="timeline-section mb-8">
        <v-row>
          <v-col cols="12" md="3" v-for="(item, i) in timeline" :key="i">
            <div class="timeline-item">
              <div class="text-h3 font-weight-black text-grey-darken-2 mb-2 timeline-year transition-color">{{ item.year }}</div>
              <div class="timeline-bar mb-4" :style="{ backgroundColor: item.color }"></div>
              <div class="text-subtitle-2 font-weight-bold text-white text-uppercase mb-2">{{ item.title }}</div>
              <div class="text-caption text-grey-lighten-1 line-height-1-8">{{ item.desc }}</div>
            </div>
          </v-col>
        </v-row>
      </section>
    </v-container>
    
    <v-footer color="#0a0a0a" class="py-10 border-t mt-8">
      <v-container fluid class="px-md-12">
        <div class="d-flex flex-column flex-md-row justify-space-between align-center">
           <div class="d-flex align-center mb-4 mb-md-0">
             <v-icon color="#ff1a4a" class="mr-2">mdi-movie-roll</v-icon>
             <span class="font-weight-black text-h6 letter-spacing-1 text-white">ANIMEFLUX</span>
           </div>
           <div class="d-flex flex-wrap justify-center mb-4 mb-md-0" style="gap: 24px;">
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Privacy Policy</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Terms of Service</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">API Docs</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Contact Us</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Careers</a>
           </div>
           <div class="text-caption text-grey-darken-1 text-center">© 2024 ANIMEFLUX DATABASE. ALL RIGHTS RESERVED.</div>
        </div>
      </v-container>
    </v-footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const masterpieces = ref([
  { title: 'My Neighbor Totoro', rating: '9.2', year: '1988', genre: 'Fantasy / Adventure', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop' },
  { title: 'Princess Mononoke', rating: '8.9', year: '1997', genre: 'Epic / Action', img: 'https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=600&auto=format&fit=crop' },
  { title: 'Howl\'s Moving Castle', rating: '9.1', year: '2004', genre: 'Romance / Steampunk', img: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop' }
])

const founders = ref([
  { name: 'Hayao Miyazaki', title: 'Founding Director', desc: 'The visionary behind the studio\'s most iconic works, known for his deep environmental themes and strong female leads.', img: 'https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=200&auto=format&fit=crop' },
  { name: 'Isao Takahata', title: 'Co-Founder', desc: 'A pioneer of realistic animation and profound human dramas, including the heart-wrenching Grave of the Fireflies.', img: 'https://images.unsplash.com/photo-1510337550647-e84f83e331cb?q=80&w=200&auto=format&fit=crop' }
])

const timeline = ref([
  { year: '1985', title: 'Studio Founded', desc: 'Establishment in Tokyo by Miyazaki, Takahata, and Suzuki.', color: '#ff1a4a' },
  { year: '2001', title: 'Spirited Away', desc: 'Winning the Academy Award for Best Animated Feature.', color: '#88d8b0' },
  { year: '2013', title: 'Museum Opening', desc: 'Ghibli Museum in Mitaka becomes a global cultural landmark.', color: '#ffb8b8' },
  { year: '2023', title: 'The New Era', desc: 'Miyazaki returns with The Boy and the Heron to critical acclaim.', color: '#d8c0c0' }
])
</script>

<style scoped>
.studio-container {
  background-color: #141414;
  min-height: 100vh;
}
.hero-section {
  height: 60vh;
  min-height: 400px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=2000&auto=format&fit=crop'); /* Temple/nature bg */
  background-size: cover;
  background-position: center;
  z-index: 0;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, #141414 0%, rgba(20,20,20,0.7) 50%, rgba(20,20,20,0.4) 100%);
  z-index: 0;
}
.z-index-1 { z-index: 1; }
.z-index-2 { z-index: 2; }
.max-w-600 { max-width: 600px; }
.text-pink-accent { color: #ffb8b8; }
.letter-spacing-1 { letter-spacing: 1px; }
.letter-spacing-2 { letter-spacing: 2px; }
.line-height-1-8 { line-height: 1.8; }
.border-grey { border: 1px solid #2a2a2a !important; }
.border-r { border-right: 1px solid #2a2a2a; }
.border-t { border-top: 1px solid #2a2a2a !important; }
.gap-6 { gap: 24px; }

.masterpiece-card {
  transition: transform 0.3s ease;
  cursor: pointer;
}
.masterpiece-card:hover {
  transform: translateY(-8px);
  border-color: #ff1a4a !important;
}
.card-img {
  transition: transform 0.5s ease;
}
.masterpiece-card:hover .card-img {
  transform: scale(1.05);
}
.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
}
.transition-color {
  transition: color 0.3s ease;
}
.timeline-item:hover .timeline-year {
  color: #ffb8b8 !important;
}
.timeline-bar {
  height: 4px;
  width: 100%;
  border-radius: 2px;
}
.footer-link:hover {
  color: #ffb8b8 !important;
}
</style>
