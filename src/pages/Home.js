import { IonButton, IonButtons, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCheckbox, IonCol, IonContent, IonFab, IonFabButton, IonGrid, IonHeader, IonIcon, IonItem, IonPage, IonRow, IonSlide, IonSlides, IonToolbar } from '@ionic/react';
import styles from './Home.module.scss';

import { addOutline, menuOutline, notificationsOutline, searchOutline } from "ionicons/icons";
import { getCategories, getNotes } from '../store/Selectors';
import { CategoryStore, NoteStore } from '../store';
import { markNote } from "../store/NoteStore";

const Home = () => {

	const categories = CategoryStore.useState(getCategories);
	const notes = NoteStore.useState(getNotes);

	const getNoteStyle = (categoryID, isComplete = false) => {

		const categoryColor = categories.filter(category => category.id === categoryID)[0].color;

		return {

			"--background": categoryColor,
			"--background-checked": categoryColor,
			"--border-style": "none",
			"opacity": isComplete ? "0.6" : "1"
		}
	}

	return (
		<IonPage>
			<IonHeader>
				<IonToolbar>
					<IonButtons slot="start">
						<IonButton>
							<IonIcon icon={ menuOutline } />
						</IonButton>
					</IonButtons>

					<IonButtons slot="end">
						<IonButton>
							<IonIcon icon={ searchOutline } />
						</IonButton>

						<IonButton>
							<IonIcon icon={ notificationsOutline } />
						</IonButton>
					</IonButtons>
				</IonToolbar>
			</IonHeader>
			<IonContent fullscreen>

				<IonGrid>
					<IonRow className="ion-justify-content-center">
						<IonCol size="12" className="ion-text-center ion-padding-top">
							<h3>Alto Bosque</h3>
							<IonCardSubtitle className={ styles.heading }>
								20149
							</IonCardSubtitle>
							<IonCardSubtitle className={ styles.heading }>
								Hernan Medrano
							</IonCardSubtitle>
						</IonCol>
					</IonRow>

					<IonRow>
						<IonCol size="12" className="ion-padding-start ion-padding-top ion-padding-bottom">
							<IonCardSubtitle className={ styles.heading }>
								Grupos
							</IonCardSubtitle>
						</IonCol>
					</IonRow>
				</IonGrid>

				<IonSlides id="slider" options={{ slidesPerView: "auto", zoom: true, grabCursor: true }} className={ `${ styles.categorySlider } ion-padding-bottom` }>
					{ categories.map((category, index) => {

						const noteCount = notes.filter(n => n.category_id === category.id).length;

						return (

							<IonSlide key={ `categorySlide_${ index }`}>
								<IonCol className="ion-text-left">
									<IonCard>
										<IonCardHeader className="ion-no-padding">

											<div className={ styles.slideCount }>
											<p className={ styles.slideCountText }><span className={ styles.highlightColor }>Capitán:</span> { category.capitan }</p>
											<p className={ styles.noPadding }><span className={ styles.highlightColor }>Auxiliar:</span> { category.auxiliar }</p>
											</div>
											<div className={ styles.slideHeader }>
												<h6>{ category.name }</h6>
											</div>
										</IonCardHeader>

										<IonCardContent>
											<div className={ styles.categoryColor } style={{ borderBottom: `2px solid ${ category.color }` }}></div>
										</IonCardContent>
									</IonCard>
								</IonCol>
							</IonSlide>
						);
					})}
				</IonSlides>

				<IonGrid className={ styles.bottomContainer }>
					<IonRow>
						<IonCol size="12" className="ion-padding-start">
							<IonCardSubtitle className={ styles.heading }>
								Información Reciente
							</IonCardSubtitle>
						</IonCol>
					</IonRow>
					
					<div className={ styles.recentNotes }>

						{ notes.map((note, index) => {

							return (

									<IonRow key={ `note_${ index }` } className="animate__animated animate__faster" id={ `noteRow_${ note.id }` }>
										<IonCol size="12">
											<IonItem>
												<IonCheckbox checked={ note.complete } style={ getNoteStyle(note.category_id, note.complete) } onClick={ () => markNote(note.id) } disabled />
												<div className={ `${ styles.noteContent } ion-padding-bottom` }>
													<h4 style={ note.complete ? { textDecoration: "line-through", opacity: "0.6", textAlign: "left", color: "#3dc2ff", display: "flex", justifyContent: "space-between", alignItems: "center" } : { textAlign: "left", color: "#3dc2ff", display: "flex", justifyContent: "space-between", alignItems: "center" } }><span>{ note.note }</span> <span style={ { fontSize: "0.75rem" } }>{ note.fecha }</span></h4>
													<p className={ styles.slideCountText } style={ { color: note.color, paddingLeft: "1rem" } }><span style={ { color: note.color } }>NroP:</span> { note.numPubs }</p>
													<p className={ styles.slideCountText } style={ { color: note.color, paddingLeft: "1rem" } }><span style={ { color: note.color } }>NroPrc:</span> { note.numPrec }</p>
												</div>
											</IonItem>
										</IonCol>
										</IonRow>
							);
						})}
					</div>
				</IonGrid>

				<IonFab vertical="bottom" horizontal="end" slot="fixed" className="ion-padding">
					<IonFabButton routerLink="/add">
						<IonIcon icon={ addOutline } />
					</IonFabButton>
				</IonFab>
			</IonContent>
		</IonPage>
	);
};

export default Home;
