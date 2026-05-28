package web

import (
	"net/http"

	"github.com/gorilla/mux"
)

const (
	PageDefault = 0
	PerPageDefault = 0
	PerPageMaximum = 200
	LogsPerPageDefault = 10_000
	LogsPerPageMaximum = 10_000
	LimitDefault = 60
	LimitMaximum = 200
)

type Params struct {
	UserId string
	TokenId string
	Timestamp int64
	TimeRange string
	SchemeId string
	Scope string
}

func ParamsFromRequest(r *http.Request) *Params {
	params := &Params{}

	props := mux.Vars(r)
	query := r.URL.Query()

	params.UserId = props["user_id"]
	params.TokenId = props["token_id"]
	// params.Timestamp = 
	params.SchemeId = props["scheme_id"]
	params.Scope = query.Get("scope")
	params.TimeRange = query.Get("time_range")

	return params

}