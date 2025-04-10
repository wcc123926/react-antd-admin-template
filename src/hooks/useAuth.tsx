import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useAppDispatch } from '../redux/store';
import { logOut } from '../redux/slices/authSlice';


const useAuth = () => {

    const dispatch = useAppDispatch();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(false);
    // const [session, setSession] = useState<boolean | null>(null);

    useEffect(() => {
        // supabase.auth.getSession().then(({ data: { session } }) => {
        //     setSession(session);
        // })

        const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
            console.log(event, session, "session")
            if (event === 'SIGNED_IN' && session) {
                // dispatch(setAuth({ user: session.user, session }));
                setIsAuthenticated(true);
            } else if (event === 'SIGNED_OUT') {
                setIsAuthenticated(false);
                dispatch(logOut());
            }
        });
        return () => {
            authListener.subscription.unsubscribe();
        };
    }, [dispatch]);

    return [isAuthenticated];
};

export default useAuth;

//   if (event === 'INITIAL_SESSION') {
//     // handle initial session
//   } else if (event === 'SIGNED_IN') {
//     // handle sign in event
//   } else if (event === 'SIGNED_OUT') {
//     // handle sign out event
//   } else if (event === 'PASSWORD_RECOVERY') {
//     // handle password recovery event
//   } else if (event === 'TOKEN_REFRESHED') {
//     // handle token refreshed event
//   } else if (event === 'USER_UPDATED') {
//     // handle user updated event
//   }