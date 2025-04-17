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
    // console.log(params)
    const notifications: NotificationType[] = [
        {
            id: 2660,
            title: 'You picking chai or coffee?',
            lastActive: new Date(Date.now() - 1000).toISOString(),
            isRead: false
        },
        {
            id: 23,
            title: 'Deploy Friday? You brave soul.',
            lastActive: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
            isRead: false
        },
        {
            id: 21,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-08T14:19:00Z',
            isRead: false
        },
        {
            id: 27,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-08T14:03:00Z',
            isRead: true
        },
        {
            id: 30,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-08T13:40:00Z',
            isRead: false
        },
        {
            id: 13,
            title: 'Refactor complete. Nothing works, but the code is prettier.',
            lastActive: '2025-04-08T13:26:00Z',
            isRead: true
        },
        {
            id: 20,
            title: 'Coffee machine is now officially declared as a development dependency',
            lastActive: '2025-04-08T09:15:00Z',
            isRead: true
        },
        {
            id: 18,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-08T05:08:00Z',
            isRead: true
        },
        {
            id: 24,
            title: 'Build failed successfully',
            lastActive: '2025-04-08T04:49:00Z',
            isRead: true
        },
        {
            id: 8,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-08T01:10:00Z',
            isRead: true
        },
        {
            id: 9,
            title: 'New patch: Now with 200% more bugs!',
            lastActive: '2025-04-08T01:01:00Z',
            isRead: true
        },
        {
            id: 17,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-07T23:06:00Z',
            isRead: true
        },
        {
            id: 9,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-07T20:33:00Z',
            isRead: true
        },
        {
            id: 25,
            title: 'Refactor complete. Nothing works, but the code is prettier.',
            lastActive: '2025-04-07T17:48:00Z',
            isRead: false
        },
        {
            id: 12,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-07T16:03:00Z',
            isRead: false
        },
        {
            id: 28,
            title: 'Bugs are officially accepted as a feature',
            lastActive: '2025-04-07T15:12:00Z',
            isRead: false
        },
        {
            id: 2,
            title: '404: Motivation not found. Have you tried turning it off and on again?',
            lastActive: '2025-04-07T05:10:00Z',
            isRead: false
        },
        {
            id: 29,
            title: "Commit message: 'Fixed stuff' – future you will hate this.",
            lastActive: '2025-04-07T02:17:00Z',
            isRead: false
        },
        {
            id: 23,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-06T23:46:00Z',
            isRead: true
        },
        {
            id: 4,
            title: 'Deploy Friday? You brave soul.',
            lastActive: '2025-04-06T23:15:00Z',
            isRead: false
        },
        {
            id: 11,
            title: 'Your code is running away! Quick, catch it before it becomes a bug!',
            lastActive: '2025-04-06T20:25:00Z',
            isRead: true
        },
        {
            id: 7,
            title: 'Warning: Keyboard may contain traces of productivity',
            lastActive: '2025-04-06T19:53:00Z',
            isRead: false
        },
        {
            id: 21,
            title: 'Refactor complete. Nothing works, but the code is prettier.',
            lastActive: '2025-04-06T18:07:00Z',
            isRead: false
        },
        {
            id: 13,
            title: 'Deploy Friday? You brave soul.',
            lastActive: '2025-04-06T12:12:00Z',
            isRead: true
        },
        {
            id: 27,
            title: 'Deploy Friday? You brave soul.',
            lastActive: '2025-04-06T09:58:00Z',
            isRead: true
        },
        {
            id: 23,
            title: 'Coffee machine is now officially declared as a development dependency',
            lastActive: '2025-04-06T09:28:00Z',
            isRead: true
        }
    ];

    const res: NotificationResponse = {
        data: notifications,
        totalPage: 2,
        totalData: notifications.length,
        pageNumber: 0,
        hasNext: true
    }
    // the notification array must be pre-sorted according to lastActive
    return new Promise(resolve => setTimeout(() => resolve(res), 2000));
};

interface GetNotificationParams {
    pageParams: Pick<PageParamsType, 'page'>
}

export const notificationPageSize = 20;
export const useGetNotification = ({ pageParams }: GetNotificationParams) => {
    const defaultPageParams: PageParamsType = {
        page: 1,
        pageSize: notificationPageSize,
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