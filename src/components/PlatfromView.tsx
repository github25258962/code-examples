import React from 'react'
import { Platform } from 'react-native'
import RN from '../RN'

export const PlatfromView = ({children}) => {
    return (
        <>
            {
                <RN.View style={{flex: 1}}>{children}</RN.View>
            }
        </>
    ) 
}
