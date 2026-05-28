package domain

import "strconv"

type StringMap map[string]string

type Session struct {
	Id string `json:"id"`
	Token string `json:"token"`
	CreateAt int64 `json:"create_at"`
	ExpiresAt int64 `json:"expires_at"`
	LastActivityAt int64 `json:"last_activity_at"`
	UserId string `json:"user_id"`
	DeviceId string `json:"device_id"`
	Props StringMap `json:"props"`
}

func (s *Session) IsExpired() bool {
	if s.ExpiresAt <= 0 {
		return false
	}
	if GetMillis() > s.ExpiresAt {
		return true
	}
	return false
}

func (s *Session) IsMobileApp() bool {
	return s.DeviceId != "" || s.IsMobile()
}

func (s *Session) IsMobile() bool {
	val, ok := s.Props[UserAuthServiceIsMobile]
	if !ok {
		return false
	}
	isMobile, err := strconv.ParseBool(val)
	if err != nil {
		return false
	}
	return  isMobile
}