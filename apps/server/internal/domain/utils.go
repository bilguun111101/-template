package domain

import "time"

func GetMillis() int64 {
	return GetMillisForTime(time.Now())
}

func GetMillisForTime(thisTime time.Time) int64 {
	return thisTime.UnixMilli()
}

func GetTimeForMillis(millis int64) time.Time {
	return time.UnixMilli(millis)
}