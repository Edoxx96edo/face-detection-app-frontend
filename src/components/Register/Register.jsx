import React from "react";
import { Component } from "react";

class Register extends Component{

    constructor(props){
        super(props);
        this.state ={
            email:'',
            password:'',
            name:''
        }
    }

    onPasswordChange =(event)=>{
        this.setState({password: event.target.value})
    }
    
    onEmailChange =(event)=>{
        this.setState({email: event.target.value})
    }
    onNameChange =(event)=>{
        this.setState({name: event.target.value})
    }

    onSubmitRegister =()=>{
        fetch('http://localhost:3000/register',{
            method:'post',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({
                name: this.state.name,
                email: this.state.email,
                password: this.state.password
            })
            // backend server.js elabora la request e da una response 
            // che prendiamo con then
        })
        .then(response => response.json())
        .then(user =>{
            if(user.id){
                this.props.onRouteChange('home')
                this.props.loadUser(user)
            }
        })

    }
    
    render(){
        return(
            <main className="pa4 flex items-center black-80" >
                    <div className="measure center shadow-3 w-30 signForm" style={{minHeight:'60vh'}}>
                        <div id="sign_up" className="ba b--transparent ph0 tc mh0">
                            <legend className="f4 fw6 ph0 mh0 flex justify-center" style={{position:'relative', marginTop:'20px'}}>Register</legend>
                            <div className="mt3">
                                <label className="db fw6 lh-copy f6" htmlFor="email-address">Name</label>
                                <input 
                                    onChange={this.onNameChange}
                                    className="pa2 input-reset ba  b--black bg-transparent hover-bg-black hover-white w-100" 
                                    type="text" 
                                    name="name"  
                                    id="name"/>
                            </div>
                            <div className="mt3">
                                <label className="db fw6 lh-copy f6" htmlFor="email-address">Email</label>
                                <input
                                    onChange={this.onEmailChange}
                                    className="pa2 input-reset ba  b--black bg-transparent hover-bg-black hover-white w-100" 
                                    type="email" 
                                    name="email-address"  
                                    id="email-address"/>
                            </div>
                            <div className="mv3">
                                <label className="db fw6 lh-copy f6" htmlFor="password">Password</label>
                                <input
                                    onChange={this.onPasswordChange}
                                    className="b pa2 input-reset ba b--black bg-transparent hover-bg-black hover-white w-100" 
                                    type="password" 
                                    name="password"  
                                    id="password"/>
                            </div>
                            <div className="center">
                                <input className="b ph3 pv2 input-reset ba b--black bg-transparent grow pointer f6 dib"
                                    type="submit" 
                                    value="Register"
                                    onClick={()=>this.onSubmitRegister()}/>
                            </div>
                            <div className="lh-copy mt3 ">
                                <p className="f6 link dim black db tc pointer" onClick={()=>{this.props.onRouteChange('signin')}}>Sign in</p>
                            </div>
                        </div>
                        
                        
                    </div>
                </main>
            )
    }
}
export default Register