import React from "react";
import { Component } from "react";
import "./form.css"
class SignIn extends Component{

    constructor(props){
        super(props);
        this.state ={
            signInEmail:'',
            signInPassword:''
        }
    }

    onPasswordChange =(event)=>{
        this.setState({signInPassword: event.target.value})
    }

    onEmailChange =(event)=>{
        this.setState({signInEmail: event.target.value})
    }

    onSubmitSignIn =()=>{
        fetch('http://localhost:3000/signin',{
            method:'post',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({
                email: this.state.signInEmail,
                password: this.state.signInPassword
            })

        })
        .then(response => response.json())
        .then(user =>{
            if(user.id){
                this.props.loadUser(user)
                this.props.onRouteChange('home')
            }
        })
    }

    render(){

        const {onRouteChange} = this.props;
        return(
       <main className="pa4 flex items-center black-80" >
            <div className=" center shadow-3 w-30 signForm" >
                <div id="sign_up" className="ba b--transparent ph0  tc mh0">
                    <legend className="f4 fw6 ph0 mh0 flex justify-center" style={{position:'relative', marginTop:'20px'}}>Sign In</legend>
                    <div className="mt3">
                        <label className="db fw6 lh-copy f6" htmlFor="email-address">Email</label>
                        <input onChange={this.onEmailChange}
                            className="pa2 input-reset ba  b--black bg-transparent hover-bg-black hover-white w-100" type="email" name="email-address"  id="email-address"/>
                    </div>
                    <div className="mv3">
                        <label className="db fw6 lh-copy f6" htmlFor="password">Password</label>
                        <input onChange={this.onPasswordChange} 
                            className="b pa2 input-reset ba b--black bg-transparent hover-bg-black hover-white w-100" type="password" name="password"  id="password"/>
                    </div>
                    <div className="center">
                        <input className="b ph3 pv2 input-reset ba b--black bg-transparent grow pointer f6 dib"
                            type="submit" 
                            value="Sign in"

                            onClick={()=>this.onSubmitSignIn()}/>
                    </div>
                    <div className="lh-copy mt3 ">
                        <p className="f6 link dim black db tc pointer" onClick={()=>{onRouteChange('register')}}>Register</p>
                    </div>
                </div>
                
                
            </div>
        </main>
    )
    }

}
export default SignIn