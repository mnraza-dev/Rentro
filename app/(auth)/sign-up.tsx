import { useAuth, useSignUp } from '@clerk/expo';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function SignUp() {
    const { signUp, errors, fetchStatus } = useSignUp();
    const { isSignedIn } = useAuth();
    const router = useRouter();
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [code, setCode] = useState('')
    const isLoading = fetchStatus === 'fetching';
    const onSignUpPress = async () => {
        const { error } = await signUp.password({
            emailAddress: email,
            password: password,
            firstName: firstName,
            lastName: lastName,
        })

        if (error) {
            alert(error.message);
            return;
        }
        if (!error) {
            await signUp.verifications.sendEmailCode();
        }
    };
    const onVerifyPress = async () => {

    }
    if (signUp.status === 'missing_requirements' && signUp.unverifiedFields.includes('email_address') && signUp.missingFields.length === 0) {
        // Handle the case where email verification is required
        return (
            <View className='flex-1 justify-center px-6 py-12'>
                <Image source={require('../../assets/images/logo.png')}
                    resizeMode='contain'
                    className='w-48 h-48 mb-0' />
                <Text className='text-3xl text-gray-800 mb-2'>Verify account</Text>
                <Text className='text-lg text-gray-600 mb-8'>We sent a verification code to your email {email}</Text>
                <View className='flex-row gap-3 mb-4'>
                    <TextInput
                        placeholder='Enter Verification Code'
                        className='flex-1 border border-gray-300 rounded-xl px-4 py-3' placeholderTextColor="#9CA3AF"
                        keyboardType='number-pad'
                        value={code}
                        onChangeText={setCode}
                    />
                </View>
                {
                    errors.fields.code && (
                        <Text className='text-red-500 text-sm mb-4'>{errors.fields.code.message}</Text>
                    )
                }
                <TouchableOpacity disabled={isLoading} className={`bg-blue-600 rounded-xl py-3 mb-4 ${isLoading ? 'opacity-50' : ''}`}
                    onPress={onVerifyPress}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text className='text-white text-center font-bold'>Verify</Text>
                    )}
                </TouchableOpacity>
            </View>
        )
    }
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className='bg-white' keyboardShouldPersistTaps='handled'>
            <View className='flex-1 justify-center px-6 py-12'>
                <Image source={require('../../assets/images/logo.png')}
                    resizeMode='contain'
                    className='w-48 h-48 mb-0' />
                <Text className='text-3xl text-gray-800 mb-2'>Create account</Text>
                <Text className='text-lg text-gray-600 mb-8'>Find your dream home today!</Text>
                <View className='flex-row gap-3 mb-4'>
                    <TextInput
                        placeholder='First Name'
                        className='flex-1 border border-gray-300 rounded-xl px-4 py-3' placeholderTextColor="#9CA3AF"
                        autoCapitalize='words'
                        value={firstName}
                        onChangeText={setFirstName}
                    />
                    <TextInput
                        placeholder='Last Name'
                        className='flex-1 border border-gray-300 rounded-xl px-4 py-3' placeholderTextColor="#9CA3AF"
                        autoCapitalize='words'
                        value={lastName}
                        onChangeText={setLastName} />
                </View>

                <TextInput
                    placeholder='Email Address'
                    className='border border-gray-300 rounded-xl px-4 py-3 mb-4' placeholderTextColor="#9CA3AF"
                    keyboardType='email-address'
                    autoCapitalize='none'
                    value={email}
                    onChangeText={setEmail}
                />
                {
                    errors.fields.emailAddress && (
                        <Text className='text-red-500 mb-4'>{errors.fields.emailAddress.message}</Text>
                    )
                }
                <TextInput
                    placeholder='Password'
                    secureTextEntry
                    className='border border-gray-300 rounded-xl px-4 py-3 mb-6' placeholderTextColor="#9CA3AF"
                    value={password}
                    onChangeText={setPassword}
                />
                {
                    errors.fields.password && (
                        <Text className='text-red-500 mb-4'>{errors.fields.password.message}</Text>
                    )
                }
                <TouchableOpacity disabled={isLoading} className={`bg-blue-600 rounded-xl py-3 mb-4 ${isLoading ? 'opacity-50' : ''}`}
                    onPress={onSignUpPress}>
                    {isLoading ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text className='text-white text-center font-bold'>Sign Up</Text>
                    )}
                </TouchableOpacity>
                <View className='flex-row justify-center' >
                    <Text className='text-gray-600 text-center mb-4'>Already have an account?</Text>
                    <Link
                        href='/sign-in'
                        className='text-blue-600 text-center mb-4'
                    >
                        Sign In
                    </Link>

                </View>
                <View nativeID='clerk-captcha' />
            </View>
        </ScrollView>
    )
}