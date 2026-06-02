<template>
  <div class="profile-container">
    <!-- Hero Profile Header -->
    <section class="profile-header position-relative">
      <div class="profile-bg"></div>
      <div class="profile-overlay"></div>
      
      <v-container fluid class="h-100 position-relative z-index-1 px-md-12 d-flex align-end pb-12">
        <v-row class="w-100 align-end" justify="space-between">
          <v-col cols="12" md="8" class="d-flex align-end">
            <!-- Avatar -->
            <div class="avatar-wrapper position-relative mr-6">
              <v-avatar size="140" class="profile-avatar border-glow">
                <v-img src="https://images.unsplash.com/photo-1563302111-e40eb6d8a3ba?q=80&w=200&auto=format&fit=crop" cover></v-img>
              </v-avatar>
              <div class="verified-badge bg-pink-accent-3 rounded-circle d-flex align-center justify-center">
                <v-icon size="14" color="white">mdi-check-decagram</v-icon>
              </div>
            </div>
            
            <!-- User Info -->
            <div class="pb-2">
              <div class="d-flex align-center mb-2">
                <h1 class="text-h3 font-weight-bold text-white mr-4">Kaito_Sama</h1>
                <v-chip size="small" variant="outlined" color="#a0d8d8" class="font-weight-bold letter-spacing-1 text-caption px-3 rounded-pill" style="border-width: 1px;">GOLD MEMBER</v-chip>
              </div>
              <p class="text-body-1 text-grey-lighten-2 m-0">Curating the ultimate cyberpunk collection since 2021.</p>
            </div>
          </v-col>
          
          <v-col cols="12" md="4" class="text-md-right pb-2">
            <v-btn color="#ff4d4f" height="44" class="px-6 rounded-lg text-none font-weight-bold text-white edit-profile-btn" elevation="0">
              <v-icon left size="18" class="mr-2">mdi-pencil-outline</v-icon> Edit Profile
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Main Content Grid -->
    <v-container fluid class="py-12 px-md-12">
      <v-row>
        <!-- Left Sidebar -->
        <v-col cols="12" md="3">
          <!-- Navigation Menu -->
          <v-card color="#141414" elevation="0" class="rounded-lg border-grey mb-6">
            <v-list bg-color="transparent" class="p-2">
              <v-list-item class="rounded mb-1 cursor-pointer bg-pink-accent-3 text-white">
                <template v-slot:prepend>
                  <v-icon class="mr-4">mdi-view-dashboard-outline</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">Overview</v-list-item-title>
              </v-list-item>
              
              <v-list-item class="rounded mb-1 cursor-pointer text-grey-lighten-1 hover-bg-grey">
                <template v-slot:prepend>
                  <v-icon class="mr-4">mdi-bookmark-outline</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">Watchlist</v-list-item-title>
              </v-list-item>
              
              <v-list-item class="rounded mb-1 cursor-pointer text-grey-lighten-1 hover-bg-grey">
                <template v-slot:prepend>
                  <v-icon class="mr-4">mdi-star-outline</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">Ratings</v-list-item-title>
              </v-list-item>
              
              <v-list-item class="rounded mb-1 cursor-pointer text-grey-lighten-1 hover-bg-grey">
                <template v-slot:prepend>
                  <v-icon class="mr-4">mdi-comment-text-outline</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">Reviews</v-list-item-title>
              </v-list-item>
              
              <v-divider class="my-2 border-grey"></v-divider>
              
              <v-list-item class="rounded cursor-pointer text-grey-lighten-1 hover-bg-grey">
                <template v-slot:prepend>
                  <v-icon class="mr-4">mdi-cog-outline</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">Settings</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>

          <!-- Stat Boxes -->
          <v-card color="#141414" elevation="0" class="rounded-lg border-grey py-6 text-center mb-4">
            <div class="text-h3 font-weight-bold text-pink-accent mb-1">142</div>
            <div class="text-caption text-grey font-weight-bold letter-spacing-1" style="font-size: 10px !important;">MOVIES WATCHED</div>
          </v-card>
          
          <v-card color="#141414" elevation="0" class="rounded-lg border-grey py-6 text-center mb-4">
            <div class="text-h3 font-weight-bold text-white mb-1">28</div>
            <div class="text-caption text-grey font-weight-bold letter-spacing-1" style="font-size: 10px !important;">REVIEWS WRITTEN</div>
          </v-card>
          
          <v-card color="#141414" elevation="0" class="rounded-lg border-grey py-6 text-center mb-4">
            <div class="text-h3 font-weight-bold text-white mb-1">54</div>
            <div class="text-caption text-grey font-weight-bold letter-spacing-1" style="font-size: 10px !important;">WATCHLIST COUNT</div>
          </v-card>
        </v-col>

        <!-- Main Content -->
        <v-col cols="12" md="9" class="pl-md-8">
          <!-- My Watchlist -->
          <div class="mb-10">
            <div class="d-flex align-center justify-space-between mb-6">
              <h2 class="text-h5 font-weight-bold text-white">My Watchlist</h2>
              <v-btn variant="text" size="small" class="text-caption font-weight-bold text-white letter-spacing-1 px-0">VIEW ALL</v-btn>
            </div>
            
            <v-row>
              <v-col cols="6" md="3" v-for="(movie, i) in watchlist" :key="i">
                <v-card color="transparent" elevation="0" class="movie-card cursor-pointer">
                  <v-img :src="movie.img" height="280" cover class="rounded-lg mb-3 card-img border-grey-subtle"></v-img>
                  <div class="text-body-2 font-weight-medium text-white">{{ movie.title }}</div>
                </v-card>
              </v-col>
            </v-row>
          </div>

          <!-- Lower Split: Recently Watched & Latest Review -->
          <v-row>
            <!-- Recently Watched -->
            <v-col cols="12" md="6">
              <v-card color="#141414" elevation="0" class="rounded-lg border-grey h-100 p-6" style="padding: 24px;">
                <div class="d-flex align-center justify-space-between mb-6">
                  <h3 class="text-h6 font-weight-bold text-white">Recently Watched</h3>
                  <v-icon color="grey-lighten-1">mdi-history</v-icon>
                </div>
                
                <div class="d-flex flex-column" style="gap: 20px;">
                  <div class="d-flex align-center justify-space-between" v-for="(item, i) in recentWatched" :key="i">
                    <div class="d-flex align-center">
                      <v-img :src="item.img" width="48" height="48" cover class="rounded mr-4 border-grey-subtle"></v-img>
                      <div>
                        <div class="text-body-2 font-weight-medium text-white line-height-1 mb-1">{{ item.title }}</div>
                        <div class="text-caption text-grey line-height-1">{{ item.subtitle }}</div>
                      </div>
                    </div>
                    <div class="text-body-2 font-weight-bold text-white d-flex align-center">
                      <v-icon size="14" class="mr-1 text-grey-lighten-1">mdi-star-outline</v-icon> {{ item.rating }}
                    </div>
                  </div>
                </div>
              </v-card>
            </v-col>

            <!-- Latest Review -->
            <v-col cols="12" md="6">
              <v-card color="#141414" elevation="0" class="rounded-lg border-grey h-100 p-6" style="padding: 24px;">
                <div class="d-flex align-center justify-space-between mb-6">
                  <h3 class="text-h6 font-weight-bold text-white">Latest Review</h3>
                  <v-icon color="grey-lighten-1">mdi-pencil-box-outline</v-icon>
                </div>
                
                <v-card color="#1a1a1a" elevation="0" class="rounded border-grey p-5" style="padding: 20px;">
                  <div class="d-flex align-center justify-space-between mb-4">
                    <div class="text-body-2 font-weight-bold text-white">Suzume (2023)</div>
                    <div class="d-flex">
                      <v-icon v-for="n in 4" :key="n" size="14" color="#ffb8b8">mdi-star</v-icon>
                      <v-icon size="14" color="#ffb8b8">mdi-star-half-full</v-icon>
                    </div>
                  </div>
                  
                  <p class="text-body-2 text-grey-lighten-1 font-italic line-height-1-6 mb-6">
                    "A breathtaking visual masterpiece that captures the essence of loss and healing. Shinkai's ability to weave cosmic stakes with intimate human emotion remains..."
                  </p>
                  
                  <div class="d-flex align-center justify-space-between">
                    <div class="text-caption text-grey" style="font-size: 10px !important;">Reviewed on Oct 24, 2024</div>
                    <div class="text-caption text-pink-accent font-weight-bold cursor-pointer hover-white">Read Full Review</div>
                  </div>
                </v-card>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
    
    <v-footer color="#0a0a0a" class="py-8 border-t mt-8">
      <v-container fluid class="px-md-12">
        <div class="d-flex flex-column flex-md-row justify-space-between align-center">
           <div class="d-flex align-center mb-4 mb-md-0">
             <span class="font-weight-black text-h5 letter-spacing-1 text-pink-accent">ANIMEFLUX</span>
           </div>
           <div class="d-flex flex-wrap justify-center mb-4 mb-md-0" style="gap: 24px;">
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Privacy Policy</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Terms of Service</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">API Docs</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Contact Us</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Careers</a>
           </div>
        </div>
        <div class="text-caption text-grey-darken-1 mt-4">© 2024 ANIMEFLUX DATABASE. ALL RIGHTS RESERVED.</div>
      </v-container>
    </v-footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const watchlist = ref([
  { title: 'Akira', img: 'https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=300&auto=format&fit=crop' },
  { title: 'Spirited Away', img: 'https://images.unsplash.com/photo-1510337550647-e84f83e331cb?q=80&w=300&auto=format&fit=crop' },
  { title: 'Princess Mononoke', img: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=300&auto=format&fit=crop' },
  { title: 'Ghost in the Shell', img: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=300&auto=format&fit=crop' }
])

const recentWatched = ref([
  { title: 'Cyberpunk: Edgerunners', subtitle: 'Today • Ep 10', rating: '9.5', img: 'https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=100&auto=format&fit=crop' },
  { title: 'Perfect Blue', subtitle: 'Yesterday', rating: '10', img: 'https://images.unsplash.com/photo-1627856013091-fed6e4e04771?q=80&w=100&auto=format&fit=crop' },
  { title: 'Your Name', subtitle: '2 days ago', rating: '8.2', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=100&auto=format&fit=crop' }
])
</script>

<style scoped>
.profile-container {
  background-color: #0d0d0d;
  min-height: 100vh;
}
.profile-header {
  height: 340px;
}
.profile-bg {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background-image: url('https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=2000&auto=format&fit=crop'); /* Cyberpunk street */
  background-size: cover;
  background-position: center 30%;
  z-index: 0;
}
.profile-overlay {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  background: linear-gradient(to top, #0d0d0d 0%, rgba(13,13,13,0.6) 50%, rgba(13,13,13,0.2) 100%);
  z-index: 1;
}
.z-index-1 { z-index: 1; }
.z-index-2 { z-index: 2; }

.profile-avatar {
  border: 4px solid #0d0d0d;
  box-shadow: 0 0 0 2px #ff4d4f, 0 0 20px rgba(255, 77, 79, 0.4);
}
.verified-badge {
  position: absolute;
  bottom: 8px;
  right: 8px;
  width: 28px;
  height: 28px;
  border: 3px solid #0d0d0d;
}

.bg-pink-accent-3 { background-color: #ff4d4f !important; }
.text-pink-accent { color: #ffb8b8 !important; }

.border-grey { border: 1px solid #222 !important; }
.border-grey-subtle { border: 1px solid rgba(255,255,255,0.05) !important; }
.border-t { border-top: 1px solid #222 !important; }

.hover-bg-grey:hover { background-color: rgba(255,255,255,0.03); }
.cursor-pointer { cursor: pointer; }
.hover-white:hover { color: white !important; }

.letter-spacing-1 { letter-spacing: 1px; }
.line-height-1 { line-height: 1.2; }
.line-height-1-6 { line-height: 1.6; }

.card-img {
  transition: transform 0.3s ease;
}
.movie-card:hover .card-img {
  transform: scale(1.03);
}

.edit-profile-btn {
  background: linear-gradient(135deg, #ff6b6b 0%, #ff4d4f 100%) !important;
}
</style>
