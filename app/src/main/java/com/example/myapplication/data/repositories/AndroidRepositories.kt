package com.example.myapplication.data.repositories

import com.example.myapplication.data.models.*
import com.google.firebase.firestore.FirebaseFirestore
import kotlinx.coroutines.tasks.await

class ArtRepository(private val db: FirebaseFirestore = FirebaseFirestore.getInstance()) {
    suspend fun getArts(): List<ArtForm> = try {
        db.collection("arts").get().await().toObjects(ArtForm::class.java)
    } catch (e: Exception) { emptyList() }

    suspend fun getArtById(id: String): ArtForm? = try {
        db.collection("arts").document(id).get().await().toObject(ArtForm::class.java)
    } catch (e: Exception) { null }
}

class ArtistRepository(private val db: FirebaseFirestore = FirebaseFirestore.getInstance()) {
    suspend fun getArtists(): List<Artist> = try {
        db.collection("artists").get().await().toObjects(Artist::class.java)
    } catch (e: Exception) { emptyList() }
}

class EventRepository(private val db: FirebaseFirestore = FirebaseFirestore.getInstance()) {
    suspend fun getEvents(): List<Event> = try {
        db.collection("events").get().await().toObjects(Event::class.java)
    } catch (e: Exception) { emptyList() }
}

class WorkshopRepository(private val db: FirebaseFirestore = FirebaseFirestore.getInstance()) {
    suspend fun getWorkshops(): List<Workshop> = try {
        db.collection("workshops").get().await().toObjects(Workshop::class.java)
    } catch (e: Exception) { emptyList() }
}
