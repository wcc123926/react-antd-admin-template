import { useInfiniteQuery } from '@tanstack/react-query';
import { PageParamsType } from './types';

export interface NotificationType {
    id: number;
    title: string;
    lastActive: string; // ISO string
    isRead: boolean;
}

export type NotificationResponse = {
    data: NotificationType[];
    totalPage: number,
    totalData: number,
    pageNumber: number,
    hasNext: boolean
}
export const getNotification = async (params: GetNotificationParams): Promise<NotificationResponse> => {
    console.log(params)
    const notifications: NotificationType[] = [
        {
            id: 1,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-09T09:30:00Z',
            isRead: true
        },
        {
            id: 23,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-09T09:29:49Z',
            isRead: true
        },
        {
            id: 2,
            title: 'Coffee machine is now officially declared as a development dependency',
            lastActive: '2025-04-09T07:00:00Z',
            isRead: false
        },
        {
            id: 3,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-07T22:00:00Z',
            isRead: false
        },
        {
            id: 1,
            title: '404: Motivation not found. Have you tried turning it off and on again?',
            lastActive: '2025-04-06T14:15:00Z',
            isRead: false
        },
        {
            id: 1,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-09T09:30:00Z',
            isRead: true
        },
        {
            id: 23,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-09T09:29:49Z',
            isRead: true
        },
        {
            id: 2,
            title: 'Coffee machine is now officially declared as a development dependency',
            lastActive: '2025-04-09T07:00:00Z',
            isRead: false
        },
        {
            id: 3,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-07T22:00:00Z',
            isRead: false
        },
        {
            id: 1,
            title: '404: Motivation not found. Have you tried turning it off and on again?',
            lastActive: '2025-04-06T14:15:00Z',
            isRead: false
        },
        {
            id: 1,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-09T09:30:00Z',
            isRead: true
        },
        {
            id: 23,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-09T09:29:49Z',
            isRead: true
        },
        {
            id: 2,
            title: 'Coffee machine is now officially declared as a development dependency',
            lastActive: '2025-04-09T07:00:00Z',
            isRead: false
        },
        {
            id: 3,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-07T22:00:00Z',
            isRead: false
        },
        {
            id: 1,
            title: '404: Motivation not found. Have you tried turning it off and on again?',
            lastActive: '2025-04-06T14:15:00Z',
            isRead: false
        },
        {
            id: 1,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-09T09:30:00Z',
            isRead: true
        },
        {
            id: 23,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-09T09:29:49Z',
            isRead: true
        },
        {
            id: 2,
            title: 'Coffee machine is now officially declared as a development dependency',
            lastActive: '2025-04-09T07:00:00Z',
            isRead: false
        },
        {
            id: 3,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-07T22:00:00Z',
            isRead: false
        },
        {
            id: 1,
            title: '404: Motivation not found. Have you tried turning it off and on again?',
            lastActive: '2025-04-06T14:15:00Z',
            isRead: false
        },
        {
            id: 1,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-09T09:30:00Z',
            isRead: true
        },
        {
            id: 23,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-09T09:29:49Z',
            isRead: true
        },
        {
            id: 2,
            title: 'Coffee machine is now officially declared as a development dependency',
            lastActive: '2025-04-09T07:00:00Z',
            isRead: false
        },
        {
            id: 3,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-07T22:00:00Z',
            isRead: false
        },
        {
            id: 1,
            title: '404: Motivation not found. Have you tried turning it off and on again?',
            lastActive: '2025-04-06T14:15:00Z',
            isRead: false
        },
    ];
    const res: NotificationResponse = {
        data: notifications,
        totalPage: 1,
        totalData: notifications.length,
        pageNumber: 0,
        hasNext: false
    }
    // the notification array must be pre-sorted according to lastActive
    return new Promise(resolve => setTimeout(() => resolve(res), 2000));
};

interface GetNotificationParams {
    pageParams: PageParamsType
}

export const useGetNotification = ({ pageParams }: GetNotificationParams) => {

    const defaultPageParams: PageParamsType = {
        page: 1,
        pageSize: 9,
    };
    const mergedPageParams = { ...defaultPageParams, ...pageParams };

    return useInfiniteQuery({
        queryKey: ["getNotification", mergedPageParams],
        queryFn: async ({ pageParam }) => {
            const pageParamsWithPage = { ...mergedPageParams, page: pageParam ?? 1 };
            const result = await getNotification({ pageParams: pageParamsWithPage });
            return result;
        },
        initialPageParam: mergedPageParams.page,
        getNextPageParam: (lastPage) => {
            return lastPage.hasNext ? lastPage.pageNumber + 1 : undefined;
        },
    });
};