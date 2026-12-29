import React, { ReactNode, useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { UseModalRoot } from './UseModalRoot';
import { SignInItem } from '../Utils/AuthProvider';
import styles from './SignInModal.module.css';
import { useNavigate } from 'react-router';
import { useQuery,useMutation } from '@tanstack/react-query';
import { useAuth } from '../Utils/AuthProvider';
import SigninLoader from './SignInLoader/SignInLoader';

interface SignInModalProps{
    isOpen: boolean;    
}

export default function SignInModal({isOpen} : SignInModalProps){
    const auth = useAuth();
    const navigate = useNavigate();
    const modalRoot = UseModalRoot();
    const [flip, setFlip] = useState<boolean>(false);
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [displayEnterAnimation, setDisplayEnterAnimation] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false); 
    
    const [formData, setFormData] = useState<SignInItem>({
            username: '',
            password: '',
        });     
      
    const [registrationFormData, setRegistrationFormData] = useState({
            email: '',
            username: '',
            password: '',
        });     


    // Use this code if using the program with backend
    /*
    const mutation = useMutation({
        mutationFn: (formData) => auth.signin(formData),
    
        onSuccess: (data) => {
            console.log("Successfully signed in");
            setIsLoading(false);
            navigate('/');            
        },
    
        onError: (error) => {
            setIsLoading(false);
            console.error("Sign-in failed:", error);
        },
    });

    function handleSubmit(e){
        e.preventDefault();
        setIsLoading(true);
        mutation.mutate(formData);             
    }*/    



      
    const { mutate } = useMutation({
    mutationFn: async (formData: SignInItem) => auth?.mockSignin(formData),
    onSuccess: () => {
        setIsLoading(false);
        navigate("/");
    }});
 

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>){        
        e.preventDefault();           
        setIsLoading(true);
        setTimeout(() => {
            mutate(formData);
        }, 6000);   
    }

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>){
        const {name, value} = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleInputRegistrationChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>){
        const {name, value} = e.target;
        setRegistrationFormData({
            ...registrationFormData,
            [name]: value
        });
    }

    /*
    useEffect(() => {
        const keyDownHandler = event => {
            if (!isLoadingTest){
                if (event.key === 'Enter'){
                    setDisplayEnterAnimation(true);
                }            
            }
        }

        document.addEventListener('keydown', keyDownHandler);

    return () => {      
      document.removeEventListener('keydown', keyDownHandler);
    };
    },[isLoading])*/

    // Don't render if modal is closed or root doesn't exist
    if (!isOpen || !modalRoot) return null;

    return ReactDOM.createPortal(
        <div className={styles.overlay}>
            <div className={`${styles.modal_container} ${flip ? `${styles.flip}` : ''}`}>
                {/* FACE OF CARD */}
                <div className={styles.modal_content}>
                        <h1 className={styles.modal_title}>Login</h1>                    
                        <form onSubmit={(e) => handleSubmit(e)}>  
                            <div className={styles.inputfield}>               
                                <div className={styles.input_wrapper}>
                                    <span>Email / Username</span>
                                    <input
                                    className={styles.input_styling}
                                    type="text"
                                    name='username'
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    />
                                </div>
                                <div className={styles.input_wrapper}>
                                    <span>Password</span>
                                    <div className={styles.input_password_wrapper}>
                                        <input
                                        className={styles.input_styling}
                                        type={showPassword ? "text" : "password"}
                                        name='password'
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        />
                                        <button 
                                        type='button'
                                        className={styles.password_visibilty_toggle}
                                        onClick={(e) => {e.preventDefault(); setShowPassword(!showPassword)}}>
                                            <img src={`/Images/${showPassword ? 'visibility_on.svg' : 'visibility_off.svg'}`} alt="Show/Hide Password" />
                                        </button>
                                    </div>
                                </div>
                            </div>                        
                            <div className={styles.form_submit_wrapper}>         
                                <button
                                type='submit'
                                className={`${styles.submit_button}  ${displayEnterAnimation ? `${styles.enter_keypress_animation}` :  ''}`}
                                style={{
                                    backgroundColor: isLoading ? "#49245f" : "#9C5AC3"
                                }}
                                onAnimationEnd={() => setDisplayEnterAnimation(false)}
                                disabled={isLoading}
                                >
                                <span>Enter ↵</span></button> 
                                {isLoading && <SigninLoader/>}
                            </div> 
                            <button
                            className={styles.register_button}
                            onClick={(e) => {e.preventDefault(); setFlip(true);}}
                            >
                                <span>Join !</span>
                            </button>
                        </form> 
                </div>

                {/* BACK OF CARD */}
                <div className={styles.modal_content_back}>
                    <h1 className={styles.modal_title}>Register</h1>   
                    <form action="">
                        <div className={styles.inputfields}>               
                            <div className={styles.input_wrapper}>
                                <span>Email</span>
                                <input
                                className={styles.input_styling}
                                type="text"
                                name='email'
                                value={registrationFormData.email}
                                onChange={handleInputRegistrationChange}
                                />
                            </div>
                            <div className={styles.input_wrapper}>
                                <span>Username</span>
                                <input
                                className={styles.input_styling}
                                type="text"
                                name='username'
                                value={registrationFormData.username}
                                onChange={handleInputRegistrationChange}
                                />
                            </div>
                            <div className={styles.input_wrapper}>
                                <span>Password</span>
                                <div className={styles.input_password_wrapper}>
                                    <input
                                    className={styles.input_styling}
                                    type={showPassword ? "text" : "password"}
                                    name='password'
                                    value={registrationFormData.password}
                                    onChange={handleInputRegistrationChange}
                                    />
                                    <button 
                                    type='button'
                                    className={styles.password_visibilty_toggle}
                                    onClick={(e) => {e.preventDefault(); setShowPassword(!showPassword)}}>
                                        <img src={`/images/ImageCity/${showPassword ? 'visibility_on.svg' : 'visibility_off.svg'}`} alt="" />
                                    </button>
                                </div>
                            </div>
                        </div>   
                        <button
                        className={styles.register_button}                    
                        >
                            <span>Register !</span>
                        </button>
                        <button
                        className={`${styles.register_button} ${flip ? '' : `${styles.fadeout}`}`}
                        onClick={(e) => {e.preventDefault(); setFlip(false);}}
                        >
                            <span>Login</span>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    ,modalRoot)
}