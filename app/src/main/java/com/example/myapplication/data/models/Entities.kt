package com.example.myapplication.data.models

import com.google.firebase.firestore.PropertyName
import com.google.firebase.firestore.DocumentId

enum class ArtCategory(val value: String) {
    DANCE("Dance"),
    MUSIC("Music"),
    CRAFT("Craft"),
    DRAMA("Drama"),
    VISUAL_ART("Visual Art")
}

data class ArtForm(
    @DocumentId
    val id: String = "",
    val name: String = "",
    val category: String = "",
    val description: String = "",
    val imageUrl: String = "",
    val artistName: String = "", 
    val history: String? = null,
    val region: String? = null,
    val viewCount: Int = 0
)

data class Artist(
    @DocumentId
    val id: String = "",
    val name: String = "",
    val bio: String = "",
    val artForms: List<String> = emptyList(),
    val imageUrl: String = "",
    val location: ArtistLocation = ArtistLocation(),
    val whatsapp: String? = null,
    val rating: Double? = null
)

data class ArtistLocation(
    val latitude: Double = 0.0,
    val longitude: Double = 0.0,
    val address: String = "",
    val region: String? = null
)

data class Event(
    @DocumentId
    val id: String = "",
    val title: String = "",
    val description: String = "",
    val startDate: String = "",
    val endDate: String = "",
    val location: String = "",
    val imageUrl: String = "",
    val organizerId: String? = null
)

data class AppState<T>(
    val data: T,
    val loading: Boolean = false,
    val error: String? = null
)

data class Workshop(
    @DocumentId
    val id: String = "",
    val title: String = "",
    val artFormId: String = "",
    val artistId: String = "",
    val description: String = "",
    val price: Int = 0,
    val duration: String = "",
    val imageUrl: String = ""
)
