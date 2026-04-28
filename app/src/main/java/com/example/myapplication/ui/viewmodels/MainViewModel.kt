package com.example.myapplication.ui.viewmodels

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.myapplication.data.models.*
import com.example.myapplication.data.repositories.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

class MainViewModel : ViewModel() {
    private val artRepo = ArtRepository()
    private val artistRepo = ArtistRepository()
    private val eventRepo = EventRepository()
    private val workshopRepo = WorkshopRepository()

    private val _arts = MutableStateFlow<List<ArtForm>>(emptyList())
    val arts = _arts.asStateFlow()

    private val _artists = MutableStateFlow<List<Artist>>(emptyList())
    val artists = _artists.asStateFlow()

    private val _events = MutableStateFlow<List<Event>>(emptyList())
    val events = _events.asStateFlow()

    private val _workshops = MutableStateFlow<List<Workshop>>(emptyList())
    val workshops = _workshops.asStateFlow()

    private val _isLoading = MutableStateFlow(false)
    val isLoading = _isLoading.asStateFlow()

    init {
        loadAll()
    }

    private fun loadAll() {
        viewModelScope.launch {
            _isLoading.value = true
            _arts.value = artRepo.getArts()
            _artists.value = artistRepo.getArtists()
            _events.value = eventRepo.getEvents()
            _workshops.value = workshopRepo.getWorkshops()
            _isLoading.value = false
        }
    }
    
    fun getArtById(id: String): ArtForm? = _arts.value.find { it.id == id }
    fun getArtistById(id: String): Artist? = _artists.value.find { it.id == id }
}
