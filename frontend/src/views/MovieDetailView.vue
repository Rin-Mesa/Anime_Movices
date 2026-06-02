<template>
  <div class="movie-detail-view">
    <!-- Error Banner -->
    <v-alert v-if="moviesStore.error" type="error" variant="tonal" class="ma-4" closable
      @input="moviesStore.error = null">
      {{ moviesStore.error }}
    </v-alert>

    <!-- Loading State -->
    <div v-if="moviesStore.loading" class="loading-spinner">
      <v-container fluid class="py-16">
        <div class="d-flex align-center justify-center flex-column">
          <v-progress-circular indeterminate color="primary" size="64" />
          <p class="mt-4 text-h6">Loading movie details...</p>
        </div>
      </v-container>
    </div>

    <!-- Movie Content -->
    <div v-else-if="moviesStore.currentMovie" class="movie-content">
      <!-- Hero Section -->
      <div class="hero-section position-relative" style="height: 500px; overflow: hidden;">
        <v-img :src="moviesStore.currentMovie.posterImage || moviesStore.currentMovie.image" cover height="500"
          class="position-absolute w-100" />
        <div class="hero-overlay position-absolute w-100 h-100"
          style="top: 0; left: 0; background: linear-gradient(to right, #141414 0%, rgba(20,20,20,0.7) 50%, transparent 100%);">
        </div>

        <!-- Hero Content -->
        <v-container fluid class="position-relative h-100 d-flex align-end pb-8 px-md-12" style="z-index: 1;">
          <v-row class="w-100 align-end">
            <v-col cols="12" md="4" class="d-none d-md-flex">
              <v-img :src="moviesStore.currentMovie.posterImage || moviesStore.currentMovie.image" width="300"
                height="400" cover class="rounded-lg" />
            </v-col>
            <v-col cols="12" md="8" class="pb-8">
              <v-chip color="primary" size="small" class="mb-3">{{ moviesStore.currentMovie.type || 'Movie' }}</v-chip>
              <h1 class="text-h2 font-weight-black mb-2 text-white letter-spacing-1">{{ moviesStore.currentMovie.title
                }}</h1>
              <h2 v-if="moviesStore.currentMovie.title_japanese || moviesStore.currentMovie.title_jp"
                class="text-h5 font-weight-medium mb-4 text-grey-lighten-1 letter-spacing-1">
                {{ moviesStore.currentMovie.title_japanese || moviesStore.currentMovie.title_jp }}
              </h2>

              <div class="d-flex align-center mb-4 flex-wrap" style="gap: 16px;">
                <div class="d-flex align-center">
                  <v-icon color="primary" size="20" class="mr-1">mdi-star</v-icon>
                  <span class="text-h6 font-weight-bold">{{ moviesStore.currentMovie.score || 'N/A' }}</span>
                  <span class="text-body-2 text-grey ml-1">/ 10</span>
                </div>
                <div v-if="moviesStore.currentMovie.year" class="d-flex align-center text-body-2">
                  <v-icon size="18" class="mr-1">mdi-calendar</v-icon>
                  {{ moviesStore.currentMovie.year }}
                </div>
                <div v-if="moviesStore.currentMovie.duration || moviesStore.currentMovie.episodes"
                  class="d-flex align-center text-body-2">
                  <v-icon size="18" class="mr-1">mdi-clock-outline</v-icon>
                  {{ moviesStore.currentMovie.duration || `${moviesStore.currentMovie.episodes} Episodes` }}
                </div>
                <div v-if="moviesStore.currentMovie.rating" class="d-flex align-center text-body-2">
                  <v-icon size="18" class="mr-1">mdi-shield-account</v-icon>
                  {{ moviesStore.currentMovie.rating }}
                </div>
              </div>

              <p v-if="moviesStore.currentMovie.synopsis || moviesStore.currentMovie.description"
                class="text-body-1 text-grey-lighten-1 mb-6 max-w-800 line-height-1-6">
                {{ moviesStore.currentMovie.synopsis || moviesStore.currentMovie.description }}
              </p>

              <div class="d-flex" style="gap: 12px;">
                <v-btn color="primary" size="large" class="px-8">
                  <v-icon left>mdi-play-circle</v-icon> Watch Now
                </v-btn>
                <v-btn variant="outlined" size="large"
                  :prepend-icon="userStore.isInWatchlist(moviesStore.currentMovie.id) ? 'mdi-bookmark' : 'mdi-bookmark-outline'"
                  @click="toggleWatchlist" :loading="userStore.loading">
                  {{ userStore.isInWatchlist(moviesStore.currentMovie.id) ? 'In Watchlist' : 'Add to Watchlist' }}
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </v-container>
      </div>

      <!-- Details Section -->
      <v-container fluid class="py-12 px-md-12">
        <v-row>
          <!-- Main Content -->
          <v-col cols="12" md="8">
            <!-- YouTube Trailer -->
            <v-card v-if="moviesStore.currentMovie.trailer_url || moviesStore.currentMovie.trailer" color="surface"
              variant="outlined" class="mb-6 rounded-lg overflow-hidden">
              <div class="pa-4">
                <div class="text-h6 font-weight-bold mb-4">Trailer</div>
                <div class="video-container">
                  <iframe
                    v-if="getYouTubeEmbedUrl(moviesStore.currentMovie.trailer_url || moviesStore.currentMovie.trailer)"
                    :src="getYouTubeEmbedUrl(moviesStore.currentMovie.trailer_url || moviesStore.currentMovie.trailer)"
                    class="youtube-embed" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen></iframe>
                  <div v-else class="text-center py-8 text-grey">
                    <v-icon size="48" class="mb-2">mdi-video-off</v-icon>
                    <p>No trailer available</p>
                  </div>
                </div>
              </div>
            </v-card>

            <!-- Genres -->
            <v-card color="surface" variant="outlined" class="mb-6 pa-6 rounded-lg">
              <div class="text-h6 font-weight-bold mb-4">Genres</div>
              <div class="d-flex flex-wrap" style="gap: 8px;">
                <v-chip v-for="genre in displayGenres" :key="genre" color="primary" variant="outlined">
                  {{ genre }}
                </v-chip>
              </div>
            </v-card>

            <!-- Cast/Studios -->
            <v-card v-if="moviesStore.currentMovie.studios" color="surface" variant="outlined"
              class="mb-6 pa-6 rounded-lg">
              <div class="text-h6 font-weight-bold mb-4">Studios</div>
              <div class="d-flex flex-wrap" style="gap: 12px;">
                <v-chip v-for="studio in moviesStore.currentMovie.studios" :key="studio" variant="outlined">
                  {{ studio }}
                </v-chip>
              </div>
            </v-card>

            <!-- Additional Info -->
            <v-card color="surface" variant="outlined" class="pa-6 rounded-lg">
              <div class="text-h6 font-weight-bold mb-4">Movie Information</div>
              <v-row>
                <v-col cols="6" sm="3">
                  <div class="text-caption text-grey">Status</div>
                  <div class="text-body-2 font-weight-bold">{{ moviesStore.currentMovie.status || 'Unknown' }}</div>
                </v-col>
                <v-col cols="6" sm="3">
                  <div class="text-caption text-grey">Episodes</div>
                  <div class="text-body-2 font-weight-bold">{{ moviesStore.currentMovie.episodes || '-' }}</div>
                </v-col>
                <v-col cols="6" sm="3">
                  <div class="text-caption text-grey">Rating</div>
                  <div class="text-body-2 font-weight-bold">{{ moviesStore.currentMovie.rating || 'N/A' }}</div>
                </v-col>
                <v-col cols="6" sm="3">
                  <div class="text-caption text-grey">Year</div>
                  <div class="text-body-2 font-weight-bold">{{ moviesStore.currentMovie.year || '-' }}</div>
                </v-col>
                <v-col cols="6" sm="3" v-if="moviesStore.currentMovie.duration">
                  <div class="text-caption text-grey">Duration</div>
                  <div class="text-body-2 font-weight-bold">{{ moviesStore.currentMovie.duration }}</div>
                </v-col>
                <v-col cols="6" sm="3" v-if="moviesStore.currentMovie.season">
                  <div class="text-caption text-grey">Season</div>
                  <div class="text-body-2 font-weight-bold">{{ moviesStore.currentMovie.season }}</div>
                </v-col>
              </v-row>
            </v-card>

            <!-- Related Movies -->
            <v-card v-if="relatedMovies.length > 0" color="surface" variant="outlined" class="mt-6 pa-6 rounded-lg">
              <div class="text-h6 font-weight-bold mb-4">Related Movies</div>
              <v-row>
                <v-col v-for="movie in relatedMovies.slice(0, 4)" :key="movie.id" cols="6" sm="3">
                  <movie-card :movie="movie" />
                </v-col>
              </v-row>
            </v-card>

            <!-- Reviews Section -->
            <v-card color="surface" variant="outlined" class="mt-6 pa-6 rounded-lg">
              <div class="d-flex justify-space-between align-center mb-4">
                <div class="text-h6 font-weight-bold">User Reviews</div>
                <v-btn v-if="authStore.isAuthenticated" color="primary" size="small" prepend-icon="mdi-pencil"
                  @click="showReviewDialog = true">
                  Write a Review
                </v-btn>
              </div>

              <!-- Sample Reviews -->
              <div v-if="sampleReviews.length > 0">
                <div v-for="(review, index) in displayedReviews" :key="index" class="mb-4">
                  <v-divider v-if="index > 0" class="mb-4" />
                  <div class="d-flex align-start mb-2">
                    <v-avatar color="primary" size="40" class="mr-3">
                      <v-icon>mdi-account</v-icon>
                    </v-avatar>
                    <div class="flex-grow-1">
                      <div class="d-flex justify-space-between align-center mb-1">
                        <div class="font-weight-bold">{{ review.user }}</div>
                        <div class="text-caption text-grey">{{ review.date }}</div>
                      </div>
                      <v-rating v-model="review.rating" readonly size="small" color="primary" density="compact"
                        class="mb-2" />
                      <p class="text-body-2 text-grey-lighten-1">{{ review.text }}</p>
                    </div>
                  </div>
                </div>

                <!-- Pagination -->
                <div v-if="sampleReviews.length > reviewsPerPage" class="d-flex justify-center mt-6">
                  <v-pagination v-model="currentPage" :length="totalPages" :total-visible="5" color="primary" />
                </div>
              </div>

              <!-- No Reviews -->
              <div v-else class="text-center py-8">
                <v-icon size="48" color="grey">mdi-comment-text-outline</v-icon>
                <p class="text-body-2 text-grey mt-2">No reviews yet. Be the first to review!</p>
              </div>
            </v-card>
          </v-col>

          <!-- Sidebar -->
          <v-col cols="12" md="4">
            <!-- Rating Card -->
            <v-card color="surface" variant="outlined" class="mb-6 pa-6 rounded-lg text-center">
              <div class="text-h4 font-weight-black text-primary mb-2">{{ moviesStore.currentMovie.score || 'N/A' }}
              </div>
              <div class="text-body-2 text-grey">Community Rating</div>
              <v-divider class="my-4" />
              <div class="text-caption text-grey">Based on {{ moviesStore.currentMovie.scoreCount || '0' }} ratings
              </div>
            </v-card>

            <!-- Actions -->
            <v-card v-if="authStore.isAuthenticated" color="surface" variant="outlined" class="pa-6 rounded-lg">
              <div class="text-h6 font-weight-bold mb-4">Your Actions</div>
              <div class="d-flex flex-column" style="gap: 12px;">
                <v-btn
                  :prepend-icon="userStore.isFavorite(moviesStore.currentMovie.id) ? 'mdi-heart' : 'mdi-heart-outline'"
                  :color="userStore.isFavorite(moviesStore.currentMovie.id) ? 'primary' : 'grey'" variant="outlined"
                  @click="toggleFavorite" :loading="userStore.loading">
                  {{ userStore.isFavorite(moviesStore.currentMovie.id) ? 'Favorited' : 'Add to Favorites' }}
                </v-btn>
                <v-btn prepend-icon="mdi-pencil" variant="outlined">Write a Review</v-btn>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </div>

    <!-- Not Found -->
    <div v-else class="text-center py-16">
      <v-icon size="64" color="grey">mdi-movie-search-outline</v-icon>
      <p class="text-h6 mt-4">Movie not found</p>
      <router-link to="/">
        <v-btn color="primary" class="mt-4">Go Home</v-btn>
      </router-link>
    </div>

    <!-- Review Dialog -->
    <v-dialog v-model="showReviewDialog" max-width="600">
      <v-card color="surface" class="rounded-lg">
        <v-card-title class="text-h5 font-weight-bold pa-6">Write a Review</v-card-title>
        <v-card-text class="pa-6">
          <v-form @submit.prevent="submitReview" ref="reviewForm">
            <div class="mb-4">
              <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Rating</label>
              <v-rating v-model="reviewForm.rating" color="primary" size="large" hover />
            </div>

            <div class="mb-4">
              <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Your Review</label>
              <v-textarea v-model="reviewForm.text" variant="outlined" bg-color="#1a1a1a"
                placeholder="Share your thoughts about this movie..." rows="5" counter
                :rules="[v => (v && v.length >= 10) || 'Review must be at least 10 characters']" required />
            </div>
          </v-form>
        </v-card-text>
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn color="grey" variant="text" @click="showReviewDialog = false">Cancel</v-btn>
          <v-btn color="primary" @click="submitReview" :loading="submittingReview">Submit Review</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMoviesStore } from '../store/movies'
import { useUserStore } from '../store/user'
import { useAuthStore } from '../store/auth'
import MovieCard from '../components/MovieCard.vue'
import api from '../services/api'

const route = useRoute()
const router = useRouter()
const moviesStore = useMoviesStore()
const userStore = useUserStore()
const authStore = useAuthStore()

const showReviewDialog = ref(false)
const submittingReview = ref(false)
const reviewForm = ref({
  rating: 0,
  text: ''
})

const displayGenres = computed(() => {
  if (!moviesStore.currentMovie?.genres) return []
  const genres = Array.isArray(moviesStore.currentMovie.genres)
    ? moviesStore.currentMovie.genres
    : []
  return genres.map(g => typeof g === 'string' ? g : g.name)
})

const relatedMovies = computed(() => {
  if (!moviesStore.currentMovie?.genres) return []
  const currentGenres = displayGenres.value
  return moviesStore.moviesList.filter(movie => {
    if (movie.id === moviesStore.currentMovie.id) return false
    const movieGenres = Array.isArray(movie.genres)
      ? movie.genres.map(g => typeof g === 'string' ? g : g.name)
      : []
    return movieGenres.some(g => currentGenres.includes(g))
  }).slice(0, 8)
})

// Sample reviews data (would come from backend in production)
const sampleReviews = ref([
  {
    user: 'AnimeFan123',
    rating: 4.5,
    date: '2024-05-15',
    text: 'Absolutely stunning animation and compelling story. A must-watch for any anime enthusiast!'
  },
  {
    user: 'MovieCritic',
    rating: 5.0,
    date: '2024-05-10',
    text: 'Masterpiece in every aspect. The character development and world-building are exceptional.'
  },
  {
    user: 'CasualViewer',
    rating: 4.0,
    date: '2024-05-08',
    text: 'Great movie with beautiful visuals. The pacing could be better in some parts, but overall excellent.'
  },
  {
    user: 'AnimationLover',
    rating: 4.8,
    date: '2024-05-05',
    text: 'The attention to detail in every frame is remarkable. Highly recommend this to everyone.'
  },
  {
    user: 'StoryFan',
    rating: 4.2,
    date: '2024-05-01',
    text: 'Engaging plot with well-developed characters. The emotional depth really shines through.'
  }
])

const currentPage = ref(1)
const reviewsPerPage = 3

const totalPages = computed(() => Math.ceil(sampleReviews.value.length / reviewsPerPage))

const displayedReviews = computed(() => {
  const start = (currentPage.value - 1) * reviewsPerPage
  const end = start + reviewsPerPage
  return sampleReviews.value.slice(start, end)
})

const getYouTubeEmbedUrl = (url) => {
  if (!url) return null
  const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
  const match = url.match(youtubeRegex)
  return match ? `https://www.youtube.com/embed/${match[1]}` : null
}

onMounted(async () => {
  await moviesStore.fetchMovieById(route.params.id)
  await moviesStore.fetchMovies()
})

const toggleWatchlist = async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }

  if (userStore.isInWatchlist(moviesStore.currentMovie.id)) {
    await userStore.removeFromWatchlist(moviesStore.currentMovie.id)
  } else {
    await userStore.addToWatchlist(moviesStore.currentMovie.id)
  }
}

const toggleFavorite = async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }

  if (userStore.isFavorite(moviesStore.currentMovie.id)) {
    await userStore.removeFromFavorites(moviesStore.currentMovie.id)
  } else {
    await userStore.addToFavorites(moviesStore.currentMovie.id)
  }
}

const submitReview = async () => {
  if (reviewForm.value.rating === 0 || !reviewForm.value.text) {
    return
  }

  submittingReview.value = true
  try {
    const response = await api.post('/reviews', {
      movieId: moviesStore.currentMovie.id,
      rating: reviewForm.value.rating,
      text: reviewForm.value.text
    })

    if (response.data.success) {
      showReviewDialog.value = false
      reviewForm.value = { rating: 0, text: '' }
      // Refresh reviews
      await fetchReviews()
    }
  } catch (err) {
    console.error('Failed to submit review:', err)
  } finally {
    submittingReview.value = false
  }
}

const fetchReviews = async () => {
  // This would fetch real reviews from the backend
  // For now, we'll use the sample reviews
}
</script>

<style scoped>
.movie-detail-view {
  background-color: #141414;
  min-height: 100vh;
  color: #f5f5f5;
}

.max-w-800 {
  max-width: 800px;
}

.line-height-1-6 {
  line-height: 1.6;
}

.letter-spacing-1 {
  letter-spacing: 1px;
}

.video-container {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
}

.youtube-embed {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 8px;
}
</style>
