// Fonctionnalités du modal

        function ouvrirmodal(){
            document.getElementById('jmodal').style.display='block';
        }
        function fermermodal(){
            document.getElementById('jmodal').style.display='none';
        }
        function ajouternote(){
            const texte = document.querySelector('textarea').value;
            const titre = document.querySelector('.titre-note').value;
            const date = new Date().toLocaleDateString('fr-FR'); // "13/12/2023"

                // 1. Récupérer les notes existantes
                const notes = getNotes();
                // 2. Ajouter la nouvelle note
                notes.push({
                    titre: titre,
                    contenu: texte,
                    date: date
                });

                // 3. Sauvegarder
                saveNotes(notes);

                // 4. Afficher les notes
                afficherNotes();

                // 5. Fermer et vider
                fermermodal();
                viderChamps();
}


        // Fonctionnalité de la barre de recherche

        function ouvrirbarre(){
            const barre = document.getElementById('barre');
                barre.style.display = 'block';
        }
        function fermerbarre(){
            const barre = document.getElementById('barre');
                barre.style.display = 'none';
        }

        //Fonctionnalités du menu (fonctionnalité à venir)
        function ouvrirmenu(){
            const menu = document.getElementById('menu');
            if(menu.style.display === 'block'){
                menu.style.display = 'none';
            } else {
                menu.style.display = 'block';
            }
        }

        // Récupérer les notes depuis le Local Storage

        function getNotes() {
            const notes = localStorage.getItem('mesNotes');
            return notes ? JSON.parse(notes) : [];
        }

        // Sauvegarder les notes dans le Local Storage
        function saveNotes(notes) {
            localStorage.setItem('mesNotes', JSON.stringify(notes));
        }

        // Vider les champs du modal
        function viderChamps() {
            document.querySelector('.titre-note').value = '';
            document.querySelector('.textenote').value = '';
        }
        function afficherNotes() {
            const notes = getNotes();
            const container = document.getElementById('liste-notes');
            let html = '';

            for (let i = notes.length - 1; i >= 0; i--) {
                const note = notes[i];

               html += `
                    <div class="note-item">
                        <h3>${note.titre}</h3>  <!-- Retire le onclick du titre -->
                        <p>Date: ${note.date}</p>
                        <button class="afficher-btn" onclick="afficherContenu(${i})">📖 Afficher</button>
                        <button class="supprimer" onclick="supprimerNote(${i})">🗑️ Supprimer</button>
                        <div id="contenu-${i}" class="contenu-note" style="display: none; background: #f5f5f5; padding: 10px; margin-top: 10px; border: 1px solid #ddd;">
                            <p><strong>Contenu:</strong></p>
                            <p>${note.contenu}</p>
                            <button onclick="cacherContenu(${i})">Fermer</button>
                        </div>
                    </div>
                `;
            }
            container.innerHTML = html;
        }

        // Cacher le contenu de la note
        function cacherContenu(indexNote) {
            const contenuDiv = document.getElementById(`contenu-${indexNote}`);
            if (contenuDiv) {
                contenuDiv.style.display = 'none';
            }
        }
        // Afficher le contenu complet de la note
       function afficherContenu(indexNote) {
            const notes = getNotes();
            const note = notes[indexNote];

            // Cache tous les contenus d'abord
            document.querySelectorAll('.contenu-note').forEach(div => {
                div.style.display = 'none';
            });

            // Affiche le contenu de la note cliquée
            const contenuDiv = document.getElementById(`contenu-${indexNote}`);
            if (contenuDiv) {
                contenuDiv.style.display = 'block';
            }
        }
        // fonction pour les recherches

       function entrer() {
    const saisie = document.querySelector('#barre input').value.trim().toLowerCase();
    const notes = getNotes();
    const container = document.getElementById('liste-notes');

    // Filtrer les notes dont le titre contient la saisie (insensible à la casse)
    const resultats = notes.filter(note => note.titre.toLowerCase().includes(saisie));

    // Afficher les résultats
    if (resultats.length > 0) {
        let html = '';
        for (let i = 0; i < resultats.length; i++) {
            const note = resultats[i];
            html += `
                <div class="note-item">
                    <h3>${note.titre}</h3>
                    <p>Date: ${note.date}</p>
                    <button class="afficher-btn" onclick="afficherContenuRecherche('${note.titre}')">📖 Afficher</button>
                </div>
            `;
        }
        // Ajouter un bouton "Retour" après les résultats
        html += `<div style="text-align:center; margin-top:10px;">
                    <button onclick="afficherNotes()"> Retour à toutes les notes</button>
                 </div>`;
        container.innerHTML = html;
    } else {
        // Aucun résultat trouvé
        container.innerHTML = "<p style='text-align:center; color:gray;'>Aucun résultat trouvé.</p>";

        // Ajouter un bouton "Retour" après le message
        container.innerHTML += `<div style="text-align:center; margin-top:10px;">
                                    <button onclick="afficherNotes()"> Retour à toutes les notes</button>
                                </div>`;
    }

    // Fermer la barre après recherche
    fermerbarre();
}


// Afficher le contenu complet de la note dans les résultats de recherche
function afficherContenuRecherche(titreNote) {
    const notes = getNotes();
    const container = document.getElementById('liste-notes');

    // Cherche l'index de la note correspondant au titre
    const indexNote = notes.findIndex(n => n.titre.toLowerCase() === titreNote.toLowerCase());

    if (indexNote !== -1) {
        // Cache tous les contenus d'abord
        document.querySelectorAll('.contenu-note').forEach(div => {
            div.style.display = 'none';
        });

        // Crée le HTML de la note trouvée (comme dans afficherNotes)
        const note = notes[indexNote];
        const html = `
            <div class="note-item">
                <h3>${note.titre}</h3>
                <p>Date: ${note.date}</p>
                <button class="afficher-btn" onclick="afficherContenu(${indexNote})">📖 Afficher</button>
                <div id="contenu-${indexNote}" class="contenu-note" style="display: block; background: #f5f5f5; padding: 10px; margin-top: 10px; border: 1px solid #ddd;">
                    <p><strong>Contenu:</strong></p>
                    <p>${note.contenu}</p>
                    <button onclick="cacherContenu(${indexNote})">Fermer</button>
                </div>
            </div>
        `;
        container.innerHTML = html;
    } else {
        container.innerHTML = "<p style='text-align:center; color:gray;'>Aucun résultat trouvé.</p>";
    }
}



        // Afficher les notes au chargement de la page
        window.onload = afficherNotes;

        function supprimerNote(indexNote) {
            // 1. Demander confirmation
            if (!confirm("Voulez-vous vraiment supprimer cette note ?")) {
                return; // Si l'utilisateur annule, on ne fait rien
            }

            // 2. Récupérer toutes les notes
            const notes = getNotes();

            // 3. Supprimer la note du tableau
            // splice(index, 1) = supprime 1 élément à la position 'index'
            notes.splice(indexNote, 1);

            // 4. Sauvegarder le tableau mis à jour
            saveNotes(notes);

            // 5. Réafficher la liste
            afficherNotes();

            console.log("✅ Note supprimée");
        }
