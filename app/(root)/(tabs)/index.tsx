import React from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Index() {
    return (
        <SafeAreaView className='flex-1 items-center bg-gray-50'>
            <View>
                <Text className='text-4xl text-indigo-500'>Home Screen</Text>
            </View>
        </SafeAreaView>
    )
}