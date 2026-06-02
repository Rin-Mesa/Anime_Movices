<template>
  <v-card color="surface" elevation="0" class="movie-card rounded-lg overflow-hidden" :class="{ 'list-view': listView }"
    :to="`/movie/${movie.id || movie.mal_id}`" :aria-label="`View details for ${movie.title}`" role="link" tabindex="0">
    <!-- Image Container -->
    <div class="image-container" :class="{ 'list-image': listView }">
      <!-- Loading Skeleton -->
      <div v-if="imageLoading" class="image-skeleton">
        <v-skeleton-loader type="image" :height="listView ? 120 : 280" />
      </div>

      <!-- Actual Image -->
      <v-img v-show="!imageLoading" :src="displayImage" cover :height="listView ? 120 : 280"
        :width="listView ? 180 : '100%'" class="card-image" :alt="movie.title" @error="handleImageError"
        @load="imageLoading = false" />

      <!-- Overlay on Hover (Grid View Only) -->
      <div v-if="!listView" class="card-overlay">
        <div class="overlay-content">
          <v-btn icon color="primary" size="large" class="play-btn mb-3" aria-label="Play trailer">
            <v-icon size="32">mdi-play-circle</v-icon>
          </v-btn>
          <v-rating v-model="rating" readonly size="small" color="primary" class="mb-2" density="compact" />
          <span class="text-caption text-white font-weight-bold">{{ movie.score || 'N/A' }} / 10</span>
        </div>
      </div>

      <!-- Favorite Button -->
      <v-btn icon size="small" class="favorite-btn" :color="isFavorite ? 'primary' : 'white'"
        @click.prevent.stop="toggleFavorite" :aria-label="isFavorite ? 'Remove from favorites' : 'Add to favorites'">
        <v-icon>{{ isFavorite ? 'mdi-heart' : 'mdi-heart-outline' }}</v-icon>
      </v-btn>
    </div>

    <!-- Content -->
    <div class="card-content pa-4" :class="{ 'list-content': listView }">
      <!-- Title -->
      <h3 class="text-subtitle-2 font-weight-bold text-truncate text-white mb-1">
        {{ movie.title }}
      </h3>

      <!-- Meta Info -->
      <div class="meta-info">
        <span class="text-caption text-grey">{{ movie.year || 'N/A' }}</span>
        <span v-if="movie.score" class="text-caption font-weight-bold text-primary d-flex align-center">
          <v-icon size="12" class="mr-1">mdi-star</v-icon> {{ movie.score }}
        </span>
      </div>

      <!-- Description (List View Only) -->
      <p v-if="listView && (movie.description || movie.synopsis)" class="text-caption text-grey mb-3 line-clamp-2">
        {{ movie.description || movie.synopsis }}
      </p>

      <!-- Genres -->
      <div class="genres">
        <v-chip v-for="genre in displayGenres" :key="genre" size="x-small" color="rgba(255, 26, 74, 0.1)"
          text-color="primary" class="font-weight-medium">
          {{ genre }}
        </v-chip>
      </div>
    </div>
  </v-card>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  movie: {
    type: Object,
    required: true,
    validator: (obj) => {
      return 'title' in obj && ('id' in obj || 'mal_id' in obj)
    }
  },
  listView: {
    type: Boolean,
    default: false
  }
})

const imageLoading = ref(true)
const imageError = ref(false)
const isFavorite = ref(false)

const displayImage = computed(() => {
  if (imageError.value) {
    return 'https://via.placeholder.com/200x280?text=No+Image'
  }
  return props.movie.posterImage || props.movie.image || props.movie.images?.jpg?.large_image_url || 'https://via.placeholder.com/200x280?text=No+Image'
})

const rating = computed(() => {
  if (props.movie.score) {
    return Math.round(props.movie.score / 2)
  }
  return 0
})

const displayGenres = computed(() => {
  if (!props.movie.genres) return []
  const genres = Array.isArray(props.movie.genres) ? props.movie.genres : []
  return genres.slice(0, 3).map(g => typeof g === 'string' ? g : g.name)
})

const handleImageError = () => {
  imageError.value = true
  imageLoading.value = false
}

const toggleFavorite = () => {
  isFavorite.value = !isFavorite.value
}
</script>

<style scoped>
.movie-card {
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 100%);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.movie-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 32px rgba(255, 26, 74, 0.2);
  border-color: rgba(255, 26, 74, 0.3);
}

.movie-card:focus-visible {
  outline: 2px solid #ff1a4a;
  outline-offset: 2px;
}

.image-container {
  position: relative;
  height: 280px;
  overflow: hidden;
}

.image-skeleton {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.card-image {
  width: 100%;
  height: 100%;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.movie-card:hover .card-image {
  transform: scale(1.08);
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.6) 40%, rgba(0, 0, 0, 0.3) 70%, transparent 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.movie-card:hover .card-overlay {
  opacity: 1;
}

.overlay-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transform: translateY(20px);
  transition: transform 0.3s ease;
}

.movie-card:hover .overlay-content {
  transform: translateY(0);
}

.play-btn {
  background: rgba(255, 26, 74, 0.9);
  transition: all 0.3s ease;
}

.play-btn:hover {
  background: #ff1a4a;
  transform: scale(1.1);
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  transition: all 0.3s ease;
  z-index: 2;
}

.favorite-btn:hover {
  background: rgba(255, 26, 74, 0.9);
  transform: scale(1.1);
}

.card-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, rgba(26, 26, 26, 0.8) 0%, rgba(13, 13, 13, 0.95) 100%);
}

.meta-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}

.genres {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* List View Styles */
.movie-card.list-view {
  flex-direction: row;
  height: auto;
}

.movie-card.list-view .image-container.list-image {
  width: 180px;
  height: 120px;
  flex-shrink: 0;
}

.movie-card.list-view .card-content.list-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.movie-card.list-view:hover {
  transform: translateX(4px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .movie-card:hover {
    transform: translateY(-4px);
  }

  .image-container {
    height: 240px;
  }

  .movie-card.list-view {
    flex-direction: column;
  }

  .movie-card.list-view .image-container.list-image {
    width: 100%;
    height: 200px;
  }
}
</style>
