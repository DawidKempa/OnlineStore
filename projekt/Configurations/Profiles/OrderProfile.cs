using AutoMapper;
using TNAI.Dto.Orders;
using TNAI.Model.Entities;

namespace TNAI.Api.Configurations.Profiles
{
    public class OrderProfile : Profile
    {
        public OrderProfile()
        {
            CreateMap<Order, OrderDto>().ForMember(x => x.Name, d => d.MapFrom(s => s.Name));
        }
    }
}
