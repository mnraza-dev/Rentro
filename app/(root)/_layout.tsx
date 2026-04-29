import { useAuth } from '@clerk/expo';
import { Redirect, Slot } from 'expo-router';

export default function AuthRoutesLayout() {
    const { isSignedIn, isLoaded } = useAuth()
    // sync clerk 

    if (!isLoaded) null;
    if (!isSignedIn) <Redirect href={'/sign-in'} />;
    return <Slot />
}