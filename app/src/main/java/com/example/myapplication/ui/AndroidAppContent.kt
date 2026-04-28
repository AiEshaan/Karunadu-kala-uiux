package com.example.myapplication.ui

import androidx.compose.animation.*
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavType
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.navigation.compose.*
import androidx.navigation.navArgument
import coil.compose.AsyncImage
import com.example.myapplication.data.models.Art
import com.example.myapplication.data.models.Artist
import com.example.myapplication.ui.viewmodels.MainViewModel
import android.content.Intent
import android.net.Uri
import com.google.maps.android.compose.*
import com.google.android.gms.maps.model.LatLng
import com.google.android.gms.maps.model.CameraPosition
import com.google.maps.android.clustering.ClusterItem
import com.google.maps.android.compose.clustering.MarkerCluster

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun MainApp(viewModel: MainViewModel) {
    val navController = rememberNavController()
    val arts by viewModel.arts.collectAsState()
    val isLoading by viewModel.isLoading.collectAsState()

    Scaffold(
        bottomBar = {
            NavigationBar(containerColor = Color(0xFFFDFBF7)) {
                val navBackStackEntry by navController.currentBackStackEntryAsState()
                val currentRoute = navBackStackEntry?.destination?.route

                NavigationBarItem(
                    selected = currentRoute == "explore",
                    onClick = { navController.navigate("explore") },
                    icon = { Icon(Icons.Default.Explore, null) },
                    label = { Text("Explore") }
                )
                NavigationBarItem(
                    selected = currentRoute == "map",
                    onClick = { navController.navigate("map") },
                    icon = { Icon(Icons.Default.Map, null) },
                    label = { Text("Map") }
                )
                NavigationBarItem(
                    selected = currentRoute == "events",
                    onClick = { navController.navigate("events") },
                    icon = { Icon(Icons.Default.Event, null) },
                    label = { Text("Events") }
                )
                NavigationBarItem(
                    selected = currentRoute == "workshops",
                    onClick = { navController.navigate("workshops") },
                    icon = { Icon(Icons.Default.School, null) },
                    label = { Text("Guilds") }
                )
            }
        }
    ) { padding ->
        NavHost(navController, startDestination = "explore", Modifier.padding(padding)) {
            composable("explore") { ExploreScreen(arts, isLoading) { navController.navigate("art/${it.id}") } }
            composable(
                "art/{artId}",
                arguments = listOf(navArgument("artId") { type = NavType.StringType })
            ) { backStackEntry ->
                val artId = backStackEntry.arguments?.getString("artId")
                artId?.let { id ->
                    val art = viewModel.getArtById(id)
                    art?.let { ArtDetailScreen(it) { navController.popBackStack() } }
                }
            }
            composable("map") { MapScreen(viewModel, { navController.navigate("artist/${it.id}") }) }
            composable(
                "artist/{artistId}",
                arguments = listOf(navArgument("artistId") { type = NavType.StringType })
            ) { backStackEntry ->
                val artistId = backStackEntry.arguments?.getString("artistId")
                artistId?.let { id ->
                    val artist = viewModel.getArtistById(id)
                    artist?.let { ArtistDetailScreen(it) { navController.popBackStack() } }
                }
            }
            composable("events") { EventsScreen(viewModel) }
            composable("workshops") { WorkshopsScreen(viewModel) }
        }
    }
}

@Composable
fun ExploreScreen(arts: List<Art>, isLoading: Boolean, onArtClick: (Art) -> Unit) {
    Column(Modifier.fillMaxSize().background(Color(0xFFFDFBF7)).padding(24.dp)) {
        Text("Karunada Kala", fontSize = 42.sp, fontFamily = FontFamily.Serif, color = Color(0xFF1A3C34))
        Text("Golden Heritage of Karnataka", fontSize = 16.sp, fontStyle = FontStyle.Italic, color = Color(0xFF8B4513))
        
        Spacer(Modifier.height(32.dp))
        
        if (isLoading) {
            Box(Modifier.fillMaxSize(), Alignment.Center) { CircularProgressIndicator(color = Color(0xFF1A3C34)) }
        } else {
            LazyColumn(verticalArrangement = Arrangement.spacedAs(16.dp)) {
                items(arts) { art ->
                    ArtCard(art) { onArtClick(art) }
                }
            }
        }
    }
}

@Composable
fun ArtCard(art: Art, onClick: () -> Unit) {
    Card(
        modifier = Modifier.fillMaxWidth().height(280.dp).clickable(onClick = onClick),
        shape = RoundedCornerShape(24.dp)
    ) {
        Box {
            AsyncImage(model = art.imageUrl, contentDescription = null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
            Column(Modifier.fillMaxSize().padding(24.dp), verticalArrangement = Arrangement.Bottom) {
                Text(art.category.uppercase(), fontSize = 10.sp, fontWeight = FontWeight.Bold, color = Color.White)
                Text(art.name, fontSize = 28.sp, fontFamily = FontFamily.Serif, color = Color.White)
                Text(art.description, fontSize = 12.sp, color = Color.White, maxLines = 2)
            }
        }
    }
}

@Composable
fun ArtDetailScreen(art: Art, onBack: () -> Unit) {
    val context = LocalContext.current
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).background(Color(0xFFFDFBF7))) {
        Box(Modifier.height(400.dp)) {
            AsyncImage(model = art.imageUrl, contentDescription = null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
            IconButton(onClick = onBack, Modifier.padding(16.dp)) { Icon(Icons.Default.ArrowBack, null, tint = Color.White) }
        }
        Column(Modifier.padding(24.dp)) {
            Text(art.category.uppercase(), fontSize = 12.sp, fontWeight = FontWeight.Bold, color = Color(0xFF8B4513))
            Text(art.name, fontSize = 48.sp, fontFamily = FontFamily.Serif, color = Color(0xFF1A3C34))
            art.artistName?.let { Text("by Master $it", fontSize = 20.sp, fontStyle = FontStyle.Italic, color = Color(0xFF1A3C34)) }
            
            Spacer(Modifier.height(24.dp))
            Text(art.description, fontSize = 16.sp, lineHeight = 24.sp, color = Color(0xFF4A4A4A))
            
            Spacer(Modifier.height(40.dp))
            Button(
                onClick = {
                    val url = "https://wa.me/919876543210?text=I'm interested in learning about ${art.name}"
                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                    context.startActivity(intent)
                },
                Modifier.fillMaxWidth().height(56.dp),
                shape = RoundedCornerShape(28.dp),
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1A3C34))
            ) {
                Text("CONTACT GUILD")
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ArtistDetailScreen(artist: Artist, onBack: () -> Unit) {
    val context = LocalContext.current
    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).background(Color(0xFFFDFBF7))) {
        Box(Modifier.height(400.dp)) {
            AsyncImage(
                model = artist.imageUrl.ifEmpty { "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800" },
                contentDescription = null,
                Modifier.fillMaxSize(),
                contentScale = ContentScale.Crop
            )
            IconButton(onClick = onBack, Modifier.padding(16.dp)) {
                Icon(Icons.Default.ArrowBack, null, tint = Color.White)
            }
        }
        Column(Modifier.padding(24.dp)) {
            Text(
                text = "MASTER ARTISAN",
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF8B4513),
                letterSpacing = 2.sp
            )
            Text(
                text = artist.name,
                fontSize = 48.sp,
                fontFamily = FontFamily.Serif,
                color = Color(0xFF1A3C34),
                lineHeight = 52.sp
            )
            
            FlowRow(
                modifier = Modifier.padding(top = 8.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                artist.artForms.forEach { tag ->
                    Surface(
                        color = Color(0xFF1A3C34).copy(alpha = 0.1f),
                        shape = RoundedCornerShape(16.dp)
                    ) {
                        Text(
                            text = tag,
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 4.dp),
                            fontSize = 12.sp,
                            color = Color(0xFF1A3C34)
                        )
                    }
                }
            }

            Spacer(Modifier.height(32.dp))
            
            Text(
                text = "About",
                fontSize = 18.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF1A3C34)
            )
            Text(
                text = artist.bio.ifEmpty { "This master artisan has dedicated their life to the preservation of Karnataka's traditional art forms. Through years of mastery and teaching, they continue to keep our cultural heritage alive." },
                fontSize = 16.sp,
                lineHeight = 24.sp,
                color = Color(0xFF4A4A4A),
                modifier = Modifier.padding(top = 8.dp)
            )

            if (artist.location.address.isNotEmpty()) {
                Spacer(Modifier.height(32.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.LocationOn, null, tint = Color(0xFF8B4513), modifier = Modifier.size(20.dp))
                    Text(
                        text = artist.location.address,
                        modifier = Modifier.padding(start = 8.dp),
                        fontSize = 14.sp,
                        color = Color(0xFF4A4A4A)
                    )
                }
            }

            Spacer(Modifier.height(48.dp))
            
            Button(
                onClick = {
                    val phone = artist.whatsapp ?: "919876543210"
                    val url = "https://wa.me/$phone?text=Namaskara! I'm interested in your art forms."
                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url))
                    context.startActivity(intent)
                },
                modifier = Modifier.fillMaxWidth().height(64.dp),
                shape = RoundedCornerShape(32.dp),
                colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF1A3C34))
            ) {
                Icon(Icons.Default.Message, null)
                Spacer(Modifier.width(12.dp))
                Text("CONNECT WITH ARTISAN", fontWeight = FontWeight.Bold)
            }
            
            Spacer(Modifier.height(16.dp))
        }
    }
}

data class ArtistItem(
    val artist: Artist
) : ClusterItem {
    override fun getPosition(): LatLng = LatLng(artist.location.latitude, artist.location.longitude)
    override fun getTitle(): String = artist.name
    override fun getSnippet(): String = artist.artForms.joinToString(", ")
    override fun getZIndex(): Float? = null
}

@Composable
fun MapScreen(viewModel: MainViewModel, onArtistClick: (Artist) -> Unit) {
    val artists by viewModel.artists.collectAsState()
    var searchQuery by remember { mutableStateOf("") }
    val filteredArtists = if (searchQuery.isBlank()) {
        artists
    } else {
        artists.filter { it.name.contains(searchQuery, ignoreCase = true) || it.artForms.any { af -> af.contains(searchQuery, ignoreCase = true) } }
    }

    val clusterItems = remember(filteredArtists) {
        filteredArtists
            .filter { it.location.latitude != 0.0 && it.location.longitude != 0.0 }
            .map { ArtistItem(it) }
    }

    val karnataka = LatLng(15.3173, 75.7139)
    val cameraPositionState = rememberCameraPositionState {
        position = CameraPosition.fromLatLngZoom(karnataka, 7f)
    }

    Box(Modifier.fillMaxSize()) {
        GoogleMap(
            modifier = Modifier.fillMaxSize(),
            cameraPositionState = cameraPositionState
        ) {
            MarkerCluster(
                items = clusterItems,
                onClusterItemInfoWindowClick = { item ->
                    onArtistClick(item.artist)
                }
            )
        }

        // Search Bar Overlay
        Card(
            modifier = Modifier
                .padding(16.dp)
                .fillMaxWidth()
                .align(Alignment.TopCenter),
            shape = RoundedCornerShape(28.dp),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            elevation = CardDefaults.cardElevation(8.dp)
        ) {
            TextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Search artists or art forms...") },
                leadingIcon = { Icon(Icons.Default.Search, null) },
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { searchQuery = "" }) {
                            Icon(Icons.Default.Close, null)
                        }
                    }
                },
                colors = TextFieldDefaults.colors(
                    focusedContainerColor = Color.Transparent,
                    unfocusedContainerColor = Color.Transparent,
                    disabledContainerColor = Color.Transparent,
                    focusedIndicatorColor = Color.Transparent,
                    unfocusedIndicatorColor = Color.Transparent
                ),
                singleLine = true
            )
        }
    }
}

@Composable
fun EventsScreen(viewModel: MainViewModel) {
    val events by viewModel.events.collectAsState()
    LazyColumn(Modifier.fillMaxSize().padding(24.dp), verticalArrangement = Arrangement.spacedAs(16.dp)) {
        item { Text("Cultural Events", fontSize = 32.sp, fontFamily = FontFamily.Serif, color = Color(0xFF1A3C34)) }
        items(events) { event ->
            Card(Modifier.fillMaxWidth().height(120.dp), shape = RoundedCornerShape(16.dp)) {
                Row(Modifier.fillMaxSize()) {
                    AsyncImage(model = event.imageUrl, contentDescription = null, Modifier.width(120.dp).fillMaxHeight(), contentScale = ContentScale.Crop)
                    Column(Modifier.padding(16.dp)) {
                        Text(event.title, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                        Text(event.location, fontSize = 12.sp, color = Color.Gray)
                    }
                }
            }
        }
    }
}

@Composable
fun WorkshopsScreen(viewModel: MainViewModel) {
    val workshops by viewModel.workshops.collectAsState()
    LazyColumn(Modifier.fillMaxSize().padding(24.dp), verticalArrangement = Arrangement.spacedAs(16.dp)) {
        item { Text("Artisanal Guilds", fontSize = 32.sp, fontFamily = FontFamily.Serif, color = Color(0xFF1A3C34)) }
        items(workshops) { ws ->
            Card(Modifier.fillMaxWidth().height(120.dp), shape = RoundedCornerShape(16.dp)) {
                Row(Modifier.fillMaxSize()) {
                    AsyncImage(model = ws.imageUrl, contentDescription = null, Modifier.width(120.dp).fillMaxHeight(), contentScale = ContentScale.Crop)
                    Column(Modifier.padding(16.dp)) {
                        Text(ws.title, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                        Text(ws.duration, fontSize = 12.sp, color = Color.Gray)
                    }
                }
            }
        }
    }
}
