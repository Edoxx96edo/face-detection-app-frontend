import { Component, useState } from 'react'
import Navigation from './components/Navigation/Navigation'
import Logo from './components/Logo/Logo'
import ImageLinkForm from './components/ImageLinkForm/ImageLinkForm'
import Rank from './components/Rank/Rank'
import BackgroundParticles from './components/background/BackgroundParticles'
import FaceRecognition from './components/FaceRecognition/FaceRecognition'
import SignIn from './components/SignIn/SignIn'
import Register from './components/Register/Register'
/////////==============//////
/////////API COMPONENT///////
////////==============///////





const initialState ={
      input: '',
      imgUrl:'',
      box:{},
      route:'signin',
      isSignedIn:'false',
      user:{
        
            name: '',
            email: '',
            entries: 0,
            joined: new Date(),
            id:''
        
      }
    }

///////================/////////////
/////// SMART COMPONENT ////////////
///////================/////////////
class App extends Component{
  constructor(){
    super();
    this.state= initialState
  }

  

  calculateFaceLocation =(result) =>{
    //Troviamo le bounding boxex dentro l'output messo come argomento
    const clarifaiFace = result.outputs[0].data.regions[0].region_info.bounding_box;
    //debug
    console.log(clarifaiFace)
    const image = document.getElementById("inputimage")
    // boundibox è un valore numerico percentuale, ora vanno applicate all'immagine
    const height = Number(image.height)
    const width = Number(image.width)
    return{
      //QUESTO DIVENTERà IL THIS.STATE.BOX
      leftCol: clarifaiFace.left_col * width,
      topRow : clarifaiFace.top_row * height,
      rightCol: width - (clarifaiFace.right_col * width), //Perchè la width si misura da sx verso dx
      bottomRow: height - (clarifaiFace.bottom_row * height) // perchè la height si misura dall'alto vs il basso
    }

  }

  loadUser = (data) => {
    this.setState({
        user: {
            name: data.name,
            email: data.email,
            entries: data.entries,
            joined: data.joined,
            id: data.id

        }
    });
}

  onRouteChange=(route)=>{
    if (route === 'signout') {
      this.setState(initialState)
    } else if (route === 'home') {
      this.setState({isSignedIn: true})
    }
    this.setState({route: route});
    
  }

  displayFaceBox =(box) =>{
    this.setState({box: box})
  }

  onInputChange = (event) =>{
    this.setState({input : event.target.value})
  }

  onButtonSubmit = () =>{
    
  //settiamo lo state di ImgUrl

    this.setState({imgUrl:this.state.input})

  //inviamo lo state all'endpoint del backend

    fetch('http://localhost:3000/clarifai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    // inviamo l url in una proprietà chiamata input
      body: JSON.stringify({ url: this.state.imgUrl })
    })

    //il backend invia a clarifai e ci rimanda la response 

    .then(response => response.json())
    .then(result => {
      console.log(result.outputs[0].data.regions);
  // Check for API-level errors
  if (result.status && result.status.code !== 10000) {
    console.error('Clarifai API Error:', result.status.description);
    return;
  }

  // Check if outputs exist
  if (!result.outputs || !result.outputs[0] || !result.outputs[0].data || !result.outputs[0].data.regions) {
    console.error('No face detected or invalid response structure:', result);
    return;
  }
  //vediamo se clarifai ci da regioni delle bounding boxes
    const regions = result.outputs[0].data.regions;

  //se ci sono le chiamiamo la funzione che le calcola
  if (regions.length > 0) {

    //CHIAMA LA FUNZIONE DI DISPLAY

    this.displayFaceBox(this.calculateFaceLocation(result));
  }
  /////////////////////////////////////////////////
  // Update entries only if Clarifai succeeded
  /////////////////////////////////////////////////
  if (result) {
    fetch('http://localhost:3000/imageUrl', {
      method: 'put',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: this.state.user.id })
    })
    .then(response => response.json())
    .then(count => {
      this.setState({
        user: {...this.state.user, entries: count
      }});
    })
    .catch(err => console.log('Error updating entries:', err));
  }
})
    .catch(error => console.log('error', error));

  }
  render(){
     const {isSignedIn, imageUrl, route, box } = this.state;
    return (
      <div className='App '>
        <BackgroundParticles className='particles'/>
        <Navigation isSignedIn={isSignedIn}className="mt0 ml-auto" onRouteChange={this.onRouteChange} />

         
        {route ==='home'
          ? 
           <div>
              <div className="flex">
                <Logo className='mt0' style={{ marginLeft: '100px' }} />
              </div>
               <Rank  name={this.state.user.name} entries={this.state.user.entries}/>
              <ImageLinkForm onInputChange ={this.onInputChange} onButtonSubmit={this.onButtonSubmit} />
              <FaceRecognition box={this.state.box} imageUrl={this.state.imgUrl}/>

            </div>
          :(route ==="signin"
            ?<SignIn  loadUser ={this.loadUser} onRouteChange={this.onRouteChange}/>
            :<Register  loadUser ={this.loadUser} onRouteChange={this.onRouteChange} />
          )
        }
        
      </div>
    )
  }
}

export default App
