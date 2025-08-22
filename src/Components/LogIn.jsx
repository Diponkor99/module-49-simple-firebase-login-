import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut, TwitterAuthProvider } from 'firebase/auth';
import authss from '../Firebase.init';
import { useState } from 'react';

const LogIn = () => {
    const [user, setUser]=useState(null)

    const proider=new GoogleAuthProvider();
    const githproider=new GithubAuthProvider();
    const twitterProvider=new TwitterAuthProvider();
    const hangleGooglelogin=()=>{
        signInWithPopup(authss,proider)
        .then((result)=>{
            console.log("Sing in",result);
            setUser(result.user);
        })
        .catch(error=>{
            console.log("$",error.message);
            setUser(null)
        })
    }
    const hangleGooglelogOut=()=>{
        signOut(authss)
        .then(()=>{
            setUser(null);
            alert('User LogOut')
        })
        .catch(error=>{
            console.log(error)
        })
    }

    const hangleGithublogin=()=>{
          signInWithPopup(authss, githproider)
  .then((result) => {
    console.log("sing in ",result);
    setUser(result.user);

  })
          .catch(error=>{
            console.log(error)
        })
    }

    const hangleTwitterlogin=()=>{
        signInWithPopup(authss,twitterProvider)
        .then(result=>{
            console.log(result)
            setUser(result.user);
        })
        .catch(error=>{
            console.log(error.message)
        })

    }
    return (
        <div>
            <div className='h-screen flex mx-auto  w-1/2 lg:m-1/3 text-center items-center justify-center'>

                <div className='border border-b-green-300 rounded-2xl'>
                    {
              user ? <button onClick={hangleGooglelogOut} className='hover:bg-lime-700 btn m-6 text-xl font-bold text-gray-900 bg-lime-200'>Google LogOut</button>:<div>
                {/* Google login btn */}
                <button onClick={hangleGooglelogin} className='hover:bg-lime-700 btn m-6 text-xl font-bold text-gray-900 bg-lime-200'>Google Login</button>
                {/* githubLogin */}
                <button onClick={hangleGithublogin} className='hover:bg-lime-700 btn m-6 text-xl font-bold text-gray-900 bg-lime-200'>Github Login</button>
                <button onClick={hangleTwitterlogin} className='hover:bg-lime-700 btn m-6 text-xl font-bold text-gray-900 bg-lime-200'>Twitter Login</button>
              </div>
            }


    {user&& <div>
              <h1>Name: {user.displayName}</h1>
              <h1>Email: {user.email}</h1>
              <img src={user.photoURL} alt="" />
    </div>
    }

                </div>
        </div>
        <h1>dip</h1>
        </div>
    );
};

export default LogIn;